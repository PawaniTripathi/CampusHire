require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({ name:String, email:{type:String,unique:true,lowercase:true}, password:String, role:{type:String,enum:['student','recruiter']}, skills:{type:[String],default:[]}, education:{type:String,default:''}, resume:{type:String,default:''}, company:{type:String,default:''} },{timestamps:true});
const jobSchema  = new mongoose.Schema({ title:String, company:String, location:String, type:{type:String,enum:['full-time','part-time','internship']}, description:String, requirements:[String], salary:String, postedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'} },{timestamps:true});
const appSchema  = new mongoose.Schema({ job:{type:mongoose.Schema.Types.ObjectId,ref:'Job'}, applicant:{type:mongoose.Schema.Types.ObjectId,ref:'User'}, status:{type:String,enum:['pending','reviewed','accepted','rejected'],default:'pending'}, coverLetter:String },{timestamps:true});

const User        = mongoose.model('User', userSchema);
const Job         = mongoose.model('Job',  jobSchema);
const Application = mongoose.model('Application', appSchema);
const PWD = 'Test@1234';

async function main(){
  await mongoose.connect(process.env.MONGO_URI,{serverSelectionTimeoutMS:10000});
  console.log('Connected to MongoDB Atlas');
  await User.deleteMany({});
  await Job.deleteMany({});
  await Application.deleteMany({});
  console.log('Cleared existing data');

  const salt = await bcrypt.genSalt(10);
  const hp   = await bcrypt.hash(PWD, salt);

  const users = await User.insertMany([
    {name:'Arjun Sharma', email:'arjun.sharma@student.com', password:hp, role:'student', skills:['React','Node.js','MongoDB','JavaScript'], education:'B.Tech CSE, IIT Delhi'},
    {name:'Priya Patel',  email:'priya.patel@student.com',  password:hp, role:'student', skills:['Python','Machine Learning','SQL','TensorFlow'], education:'B.Tech AI/ML, NIT Surat'},
    {name:'Rohit Verma',  email:'rohit.verma@student.com',  password:hp, role:'student', skills:['Java','Spring Boot','MySQL','Docker'], education:'B.Tech IT, VIT Vellore'},
    {name:'Sneha Kapoor', email:'sneha.kapoor@google.com',  password:hp, role:'recruiter', company:'Google'},
    {name:'Vikram Nair',  email:'vikram.nair@infosys.com',  password:hp, role:'recruiter', company:'Infosys'},
  ]);

  const students   = users.filter(u=>u.role==='student');
  const recruiters = users.filter(u=>u.role==='recruiter');

  const jobs = await Job.insertMany([
    {title:'Frontend Developer Intern',   company:'Google',  location:'Bangalore, India', type:'internship', description:'Work on React/TypeScript interfaces used by millions globally.',      requirements:['React','JavaScript','HTML/CSS','TypeScript'],              salary:'50,000/month', postedBy:recruiters[0]._id},
    {title:'Full Stack Engineer',          company:'Google',  location:'Hyderabad, India', type:'full-time',  description:'Build scalable full-stack apps with React and Node.js.',             requirements:['React','Node.js','MongoDB','REST APIs','Git'],            salary:'18-25 LPA',    postedBy:recruiters[0]._id},
    {title:'Backend Developer',            company:'Infosys', location:'Pune, India',      type:'full-time',  description:'Design REST APIs and microservices for enterprise clients.',          requirements:['Java','Spring Boot','MySQL','Microservices','Docker'],   salary:'8-14 LPA',     postedBy:recruiters[1]._id},
    {title:'Data Science Intern',          company:'Infosys', location:'Chennai, India',   type:'internship', description:'Build ML models and data pipelines with real production datasets.',  requirements:['Python','Machine Learning','SQL','Pandas','Scikit-learn'],salary:'35,000/month', postedBy:recruiters[1]._id},
    {title:'DevOps Engineer',              company:'Google',  location:'Remote',            type:'full-time',  description:'Manage CI/CD pipelines, containers and cloud infra at scale.',       requirements:['Docker','Kubernetes','CI/CD','AWS','Linux'],              salary:'20-30 LPA',    postedBy:recruiters[0]._id},
    {title:'Python Developer (Part-time)', company:'Infosys', location:'Remote',            type:'part-time',  description:'Build automation tools using Python. Flexible hours for students.', requirements:['Python','REST APIs','Git','Django'],                      salary:'25,000/month', postedBy:recruiters[1]._id},
  ]);

  await Application.insertMany([
    {job:jobs[0]._id, applicant:students[0]._id, status:'reviewed', coverLetter:'Passionate about frontend and have built multiple React projects.'},
    {job:jobs[1]._id, applicant:students[0]._id, status:'pending',  coverLetter:'Strong MERN stack skills with real project experience.'},
    {job:jobs[2]._id, applicant:students[2]._id, status:'accepted', coverLetter:'Java Spring Boot experience with API development background.'},
    {job:jobs[3]._id, applicant:students[1]._id, status:'pending',  coverLetter:'Built multiple ML models. Completed Andrew Ng ML specialization.'},
  ]);

  console.log('');
  console.log('================================================================');
  console.log('  MOCK CREDENTIALS  |  Common Password: ' + PWD);
  console.log('================================================================');
  console.log('  STUDENTS (3)');
  console.log('----------------------------------------------------------------');
  students.forEach(u => console.log('  ' + u.email.padEnd(36) + u.name));
  console.log('----------------------------------------------------------------');
  console.log('  RECRUITERS (2)');
  console.log('----------------------------------------------------------------');
  recruiters.forEach(u => console.log('  ' + u.email.padEnd(36) + u.name + ' (' + u.company + ')'));
  console.log('================================================================');
  console.log('  Jobs seeded: ' + jobs.length + '   Applications seeded: 4');
  console.log('  Seed complete!');
  await mongoose.disconnect();
}

main().catch(e=>{console.error('Seed failed:',e.message);process.exit(1);});
