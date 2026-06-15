import axios from "axios";
import { getToken } from "../../auth/service/AuthService";
import type { Course } from "../data/Course";
import type { EnrolledDto } from "../../cart/dto/EnrolledDto";
import type { Lesson } from "../data/Lessons";

/*
Http ==> has headers in request,response
web socket ==> it don't have any headers

we use interceptors to send the token in every request
*/
axios.interceptors.request.use(
  function (config) {
    const token = getToken();

    if(token){
        //key --> authorization , value = token
        config.headers["Authorization"]= token;//if string,if not null
    }
    return config;
  },
  function (error) {
    
    return Promise.reject(error);
  }
);

const COURSE_URL = "http://localhost:8080/api/courses";

export const getEnrolledCorusesRequest = async():Promise<string> =>{
    const response = await axios.get(`${COURSE_URL}/enrolled-courses`);
    return response.data;
}

//one lesson for each request
export const addLessonsRequest = async(id:number,lesson:Lesson) =>{
    const response = await axios.post(`${COURSE_URL}/${id}/lessons`,lesson);
    return response.data;
    
}

export const getLessonsRequest = async(id:number):Promise<Lesson[]> =>{
        const response = await axios.get(`${COURSE_URL}/${id}/lessons`);
        return response.data;
}
export const enrolledCoruseRequest = async(courseIds:EnrolledDto):Promise<string> =>{
    const response = await axios.post(`${COURSE_URL}/enroll`,courseIds);
    return response.data;
}

export const getCoursesRequest = async ():Promise<Course[]> =>{
    const response = await axios.get(`${COURSE_URL}/teacher`);
    return response.data;
}
//for students for showing all courses
export const getAllCoursesRequest = async ():Promise<Course[]> =>{
    const response = await axios.get(`${COURSE_URL}`);
    return response.data;
}

export const createCourseRequest = 
    async(formData:FormData):Promise<string> =>{
    const response = await axios.post(COURSE_URL,formData,{
        headers: {
            "Content-Type": "multipart/form-data" //cuz we had image
            //if don't put,it will transfrom the image to json
        }
});
    return response.data;
}
    