from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "postgresql+psycopg2://student_database_kpcv_user:B55FE5idfPZ4gqKWBnqakgai06265uWW@dpg-dcq9m83rjlhs73fl058g-a.ohio-postgres.render.com/student_database_kpcv"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()