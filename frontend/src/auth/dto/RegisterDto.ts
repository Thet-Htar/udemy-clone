/*
                String userType,
				String username,
				String password,
				String email,
				String address,
				String studentEducation,
				List<String> skills,
				String education) {
*/

export interface RegisterDto {
    userType: string;
    username: string;
    password: string;
    email: string;
    address?: string;
    studentEducation?: string;
    skills?: string;
    education?: string;
}