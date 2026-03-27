from sqlmodel import create_engine, Session
from typing import Generator
from models import Note

DATABASE_URL = "sqlite:///./notes.db"
engine = create_engine(DATABASE_URL, echo=False)


def create_db_and_tables():
    SQLModel = __import__('sqlmodel').sqlmodel.SQLModel
    SQLModel.metadata.create_all(engine)


def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session
