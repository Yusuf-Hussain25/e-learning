import React, { useEffect } from "react";
import "./coursestudy.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CourseData } from "../../context/CourseContext";
import { server } from "../../main";

const CourseStudy = ({ user }) => {
  const params = useParams();

  const { fetchCourse, course } = CourseData();
  const navigate = useNavigate();

  if (user && user.role !== "admin" && !user.subscription.includes(params.id))
    return navigate("/");

  useEffect(() => {
    fetchCourse(params.id);
  }, []);
  return (
    <>
      {course && (
        <div className="course-study-page">
          <div className="course-study-card">
            <img src={`${server}/${course.image}`} alt={course.title} />
            <h2>{course.title}</h2>
            <h4>{course.description}</h4>
            <div className="course-meta">
              <span>By {course.createdBy}</span>
              <span>{course.duration} week programme</span>
            </div>
            <div className="course-study-actions">
              <Link to={`/lectures/${course._id}`} className="common-btn">
                View Lectures
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CourseStudy;
