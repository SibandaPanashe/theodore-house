from fastapi import APIRouter, BackgroundTasks, Depends
from sqlalchemy.orm import Session

from app.core.db import get_db
from app.models import Enquiry
from app.schemas import EnquiryCreate, EnquiryOut

router = APIRouter(prefix="/enquiries", tags=["enquiries"])

@router.post("", response_model=EnquiryOut, status_code=201)
def create_enquiry(payload: EnquiryCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    enq = Enquiry(**payload.model_dump())
    db.add(enq)
    db.commit()
    db.refresh(enq)
    return enq
