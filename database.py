from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "postgresql+psycopg2://student_database_3f3y_user:RVlWmg5w1UXtNpGedazKK8RyXDGB90mX@dpg-dcqbujh42hec73b7kfa0-a.ohio-postgres.render.com/student_database_3f3y"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()