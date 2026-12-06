import * as zod from "zod";



export const RegisterSchema = zod.object({
  name: zod
    .string()
    .nonempty("name is required")
    .min(3, "min lenght should be more than 3 chars")
    .max(20, "max lenght shouldn't be more than 20 chars"),

  email: zod
    .email()
    .regex(
      /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
      "invalid email",
    ),

  dateOfBirth: zod
    .string()
    .nonempty("date is required")
    .refine((dateOfBirthValue) => {
      const userDate = new Date(dateOfBirthValue).getFullYear();
      const newDate = new Date().getFullYear();
      return newDate - userDate > 10 ? true : false;
    }, "date shoud be less than 2015"),

  gender: zod.enum(["male", "female"]),

  password: zod
    .string()
    .nonempty("password is required")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "Password must meet the following requirements:- At least 8 characters long. - Contains at least one uppercase letter (A-Z). - Contains at least one lowercase letter (a-z). - Contains at least one number (0-9). - Contains at least one special character (#?!@$%^&*-)",
    ),

    rePassword : zod.string().nonempty("rePassword is required"),
}).refine( (obj)=>{
  if(obj.password === obj.rePassword){
    return true
  }else{
    return false
  }
}, {
  path:["rePassword"],
  error: "password and rePassword not match",
})


export type RegisterSchemaType = zod.infer<typeof RegisterSchema>



// //////////////////////////////////////////////////////////////////////////////

export const LoginSchema = zod.object({
  email: zod
    .email()
    .regex(
      /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
      "invalid email",
    ),

  password: zod
    .string()
    .nonempty("password is required")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "Password must meet the following requirements:- At least 8 characters long. - Contains at least one uppercase letter (A-Z). - Contains at least one lowercase letter (a-z). - Contains at least one number (0-9). - Contains at least one special character (#?!@$%^&*-)",
    ),
})


export type LoginSchemaType = zod.infer<typeof LoginSchema>