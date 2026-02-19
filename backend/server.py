from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import random
import asyncio


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class AnalyzeRequest(BaseModel):
    repo_url: str
    team_name: str
    leader_name: str

class Fix(BaseModel):
    file: str
    type: str
    line: int
    commit: str
    status: str

class TimelineItem(BaseModel):
    iteration: str
    status: str
    timestamp: str
    time: str

class AnalyzeResponse(BaseModel):
    repo_url: str
    team_name: str
    leader_name: str
    branch_name: str
    fixes: List[Fix]
    timeline: List[TimelineItem]
    total_failures_detected: int
    total_fixes_applied: int
    total_commits: int
    total_time_seconds: int
    total_time_formatted: str
    base_score: int
    speed_bonus: int
    efficiency_penalty: int
    final_score: int

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/analyze-repository", response_model=AnalyzeResponse)
async def analyze_repository(request: AnalyzeRequest):
    """
    Simulates repository analysis and returns real-time data
    """
    # Simulate processing delay
    await asyncio.sleep(2)
    
    # Generate branch name in correct format
    branch_name = f"{request.team_name.upper().replace(' ', '_')}_{request.leader_name.upper().replace(' ', '_')}_AI_FIX"
    
    # Simulate fixes with various bug types
    bug_types = ['LINTING', 'SYNTAX', 'LOGIC', 'TYPE_ERROR', 'IMPORT', 'INDENTATION']
    files = [
        'src/App.js', 'src/components/Header.js', 'src/api/client.js',
        'src/utils/helpers.js', 'src/types/interfaces.ts', 'src/services/api.js',
        'src/config/constants.py', 'Dockerfile', 'src/index.js', 'src/models/user.py',
        'tests/unit/test_api.py', 'src/middleware/auth.js'
    ]
    
    # Generate random fixes (8-12 fixes)
    num_fixes = random.randint(8, 12)
    fixes = []
    
    for i in range(num_fixes):
        bug_type = random.choice(bug_types)
        file = random.choice(files)
        line = random.randint(5, 150)
        status = 'SUCCESS' if random.random() > 0.15 else 'FAILED'
        
        fix = Fix(
            file=file,
            type=bug_type,
            line=line,
            commit=f"[AI-AGENT] Fix {bug_type.lower()} issue in {file}",
            status=status
        )
        fixes.append(fix)
    
    # Generate timeline (3-5 iterations)
    num_iterations = random.randint(3, 5)
    timeline = []
    base_time = datetime.now(timezone.utc)
    
    for i in range(1, num_iterations + 1):
        status = 'PASSED' if random.random() > 0.2 else 'FAILED'
        iteration_time = 40 + random.randint(0, 30)
        
        timeline_item = TimelineItem(
            iteration=f"{i}/{num_iterations}",
            status=status,
            timestamp=base_time.strftime('%I:%M:%S %p'),
            time=f"{iteration_time}s"
        )
        timeline.append(timeline_item)
        base_time = base_time.replace(second=base_time.second + iteration_time)
    
    # Calculate counters
    total_failures_detected = len(fixes)
    total_fixes_applied = len([f for f in fixes if f.status == 'SUCCESS'])
    total_commits = random.randint(18, 25)
    
    # Calculate time
    total_time_seconds = random.randint(200, 350)
    minutes = total_time_seconds // 60
    seconds = total_time_seconds % 60
    total_time_formatted = f"{minutes}m {seconds:02d}s"
    
    # Calculate score
    base_score = 100
    speed_bonus = 10 if total_time_seconds < 300 else 0
    efficiency_penalty = max(0, (total_commits - 20) * -2) if total_commits > 20 else 0
    final_score = base_score + speed_bonus + efficiency_penalty
    
    response = AnalyzeResponse(
        repo_url=request.repo_url,
        team_name=request.team_name,
        leader_name=request.leader_name,
        branch_name=branch_name,
        fixes=fixes,
        timeline=timeline,
        total_failures_detected=total_failures_detected,
        total_fixes_applied=total_fixes_applied,
        total_commits=total_commits,
        total_time_seconds=total_time_seconds,
        total_time_formatted=total_time_formatted,
        base_score=base_score,
        speed_bonus=speed_bonus,
        efficiency_penalty=efficiency_penalty,
        final_score=final_score
    )
    
    return response

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()