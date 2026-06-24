// data.js — MAIT Staff Data
const staffData = [
  // ── CSE ──
  { id:1,  name:"Dr. Neelam Sharma",    role:"HOD",           dept:"CSE",   block:"A", floor:"3", room:"301", email:"neelam.sharma@mait.ac.in",   phone:"011-27302000 ext 301", available:true  },
  { id:2,  name:"Dr. Amit Choudhary",   role:"Professor",     dept:"CSE",   block:"A", floor:"3", room:"305", email:"amit.choudhary@mait.ac.in",  phone:"011-27302000 ext 305", available:true  },
  { id:3,  name:"Ms. Pooja Verma",      role:"Asst. Professor",dept:"CSE",  block:"A", floor:"3", room:"308", email:"pooja.verma@mait.ac.in",     phone:"011-27302000 ext 308", available:false },
  { id:4,  name:"Mr. Sandeep Rawat",    role:"Asst. Professor",dept:"CSE",  block:"A", floor:"3", room:"310", email:"sandeep.rawat@mait.ac.in",   phone:"011-27302000 ext 310", available:true  },
  { id:5,  name:"Ms. Ritu Garg",        role:"Asst. Professor",dept:"CSE",  block:"A", floor:"3", room:"312", email:"ritu.garg@mait.ac.in",       phone:"011-27302000 ext 312", available:true  },
  { id:6,  name:"Mr. Vivek Sharma",     role:"Lab Staff",     dept:"CSE",   block:"A", floor:"2", room:"210", email:"vivek.sharma@mait.ac.in",    phone:"011-27302000 ext 210", available:true  },

  // ── IT ──
  { id:7,  name:"Dr. Sumeet Gill",      role:"HOD",           dept:"IT",    block:"A", floor:"2", room:"201", email:"sumeet.gill@mait.ac.in",     phone:"011-27302000 ext 201", available:true  },
  { id:8,  name:"Dr. Priya Mehta",      role:"Professor",     dept:"IT",    block:"A", floor:"2", room:"204", email:"priya.mehta@mait.ac.in",     phone:"011-27302000 ext 204", available:false },
  { id:9,  name:"Mr. Rahul Bansal",     role:"Asst. Professor",dept:"IT",   block:"A", floor:"2", room:"207", email:"rahul.bansal@mait.ac.in",    phone:"011-27302000 ext 207", available:true  },
  { id:10, name:"Ms. Ankita Singh",     role:"Asst. Professor",dept:"IT",   block:"A", floor:"2", room:"209", email:"ankita.singh@mait.ac.in",    phone:"011-27302000 ext 209", available:true  },

  // ── ECE ──
  { id:11, name:"Dr. R. K. Gupta",      role:"HOD",           dept:"ECE",   block:"B", floor:"3", room:"301", email:"rk.gupta@mait.ac.in",        phone:"011-27302000 ext 401", available:true  },
  { id:12, name:"Dr. Sunita Yadav",     role:"Professor",     dept:"ECE",   block:"B", floor:"3", room:"305", email:"sunita.yadav@mait.ac.in",    phone:"011-27302000 ext 405", available:true  },
  { id:13, name:"Mr. Deepak Nain",      role:"Asst. Professor",dept:"ECE",  block:"B", floor:"3", room:"308", email:"deepak.nain@mait.ac.in",     phone:"011-27302000 ext 408", available:false },
  { id:14, name:"Ms. Meena Joshi",      role:"Asst. Professor",dept:"ECE",  block:"B", floor:"3", room:"311", email:"meena.joshi@mait.ac.in",     phone:"011-27302000 ext 411", available:true  },
  { id:15, name:"Mr. Kuldeep Tyagi",    role:"Lab Staff",     dept:"ECE",   block:"B", floor:"2", room:"210", email:"kuldeep.tyagi@mait.ac.in",   phone:"011-27302000 ext 410", available:true  },

  // ── ME ──
  { id:16, name:"Dr. Anil Kumar",       role:"HOD",           dept:"ME",    block:"C", floor:"2", room:"201", email:"anil.kumar@mait.ac.in",      phone:"011-27302000 ext 501", available:true  },
  { id:17, name:"Dr. Manoj Tiwari",     role:"Professor",     dept:"ME",    block:"C", floor:"2", room:"205", email:"manoj.tiwari@mait.ac.in",    phone:"011-27302000 ext 505", available:false },
  { id:18, name:"Ms. Kavita Sharma",    role:"Asst. Professor",dept:"ME",   block:"C", floor:"2", room:"208", email:"kavita.sharma@mait.ac.in",   phone:"011-27302000 ext 508", available:true  },
  { id:19, name:"Mr. Rohit Chawla",     role:"Lab Staff",     dept:"ME",    block:"C", floor:"1", room:"110", email:"rohit.chawla@mait.ac.in",    phone:"011-27302000 ext 510", available:true  },

  // ── CE ──
  { id:20, name:"Dr. Pankaj Gupta",     role:"HOD",           dept:"CE",    block:"C", floor:"1", room:"101", email:"pankaj.gupta@mait.ac.in",    phone:"011-27302000 ext 601", available:true  },
  { id:21, name:"Ms. Nidhi Agarwal",    role:"Asst. Professor",dept:"CE",   block:"C", floor:"1", room:"105", email:"nidhi.agarwal@mait.ac.in",   phone:"011-27302000 ext 605", available:true  },

  // ── EEE ──
  { id:22, name:"Dr. Sanjay Batra",     role:"HOD",           dept:"EEE",   block:"B", floor:"2", room:"201", email:"sanjay.batra@mait.ac.in",    phone:"011-27302000 ext 701", available:true  },
  { id:23, name:"Mr. Vinay Malhotra",   role:"Asst. Professor",dept:"EEE",  block:"B", floor:"2", room:"205", email:"vinay.malhotra@mait.ac.in",  phone:"011-27302000 ext 705", available:false },

  // ── Admin ──
  { id:24, name:"Mr. Suresh Dubey",     role:"Admin Staff",   dept:"Admin", block:"Admin", floor:"G", room:"001", email:"suresh.dubey@mait.ac.in",phone:"011-27302000 ext 001", available:true  },
  { id:25, name:"Ms. Rekha Chauhan",    role:"Admin Staff",   dept:"Admin", block:"Admin", floor:"G", room:"003", email:"rekha.chauhan@mait.ac.in",phone:"011-27302000 ext 003",available:true  },
  { id:26, name:"Mr. Gopal Sharma",     role:"Admin Staff",   dept:"Admin", block:"Admin", floor:"1", room:"101", email:"gopal.sharma@mait.ac.in",phone:"011-27302000 ext 100", available:false },

  // ── Library ──
  { id:27, name:"Mr. Ajay Pandey",      role:"Admin Staff",   dept:"Library",block:"Library",floor:"G",room:"L01",email:"ajay.pandey@mait.ac.in",phone:"011-27302000 ext 800", available:true  },
  { id:28, name:"Ms. Sunita Roy",       role:"Admin Staff",   dept:"Library",block:"Library",floor:"G",room:"L02",email:"sunita.roy@mait.ac.in", phone:"011-27302000 ext 801", available:true  },
];

// Color palette per department
const deptColors = {
  CSE:     { bg:"#dbeafe", text:"#1e40af" },
  IT:      { bg:"#ede9fe", text:"#5b21b6" },
  ECE:     { bg:"#d1fae5", text:"#065f46" },
  ME:      { bg:"#ffedd5", text:"#9a3412" },
  CE:      { bg:"#fef3c7", text:"#92400e" },
  EEE:     { bg:"#fce7f3", text:"#9d174d" },
  Admin:   { bg:"#f3f4f6", text:"#374151" },
  Library: { bg:"#cffafe", text:"#155e75" },
};

function getInitials(name) {
  return name.replace(/^Dr\.|^Mr\.|^Ms\./, '').trim()
    .split(' ').filter(Boolean).slice(0,2)
    .map(w => w[0]).join('').toUpperCase();
}
