//array replace with script apis
const TEAMS = [
  {
    slug: "karnataka-bulldozers",
    short: "KB",
    name: "Karnataka Bulldozers",
    industry: "Kannada Cinema",
    captain: "Kiccha Sudeep",
    titles: [2013, 2014, 2026],
    color: "#c27a00",
    logo: "assets/logos/karnataka-bulldozers.png",
    squad: [
      "Kiccha Sudeep (C)",
      "Rajeev Hanu",
      "Darling Krishna",
      "Pradeep Bogadi",
      "Karan Aryan",
      "Chandan Kumar",
      "Jayram Karthik",
      "Golden Star Ganesh",
    ],
  },
  {
    slug: "bengal-tigers",
    short: "BT",
    name: "Bengal Tigers",
    industry: "Bengali Cinema",
    captain: "Jisshu Sengupta",
    titles: [2024],
    color: "#a31d2a",
    logo: "assets/logos/bengal-tigers.png",
    squad: [
      "Jisshu Sengupta (C)",
      "Jammy Banerjee",
      "Rahul Mazumder",
      "Yusuf Chishti",
      "Uday Pratap Singh",
      "Sourav Das",
      "Bonny Sengupta",
      "Indrasish Roy",
    ],
  },
  {
    slug: "telugu-warriors",
    short: "TW",
    name: "Telugu Warriors",
    industry: "Telugu Cinema",
    captain: "Akhil Akkineni",
    titles: [2015, 2016, 2023],
    color: "#c0392b",
    logo: "assets/logos/telugu-warriors.png",
    squad: [
      "Akhil Akkineni (C)",
      "Venkatesh Daggubati",
      "Sachin Joshi",
      "Sudheer Babu",
      "Thaman S",
      "Prince Cecil",
      "Raghu",
      "Ashwin Babu",
    ],
  },
  {
    slug: "kerala-strikers",
    short: "KS",
    name: "Kerala Strikers",
    industry: "Malayalam Cinema",
    captain: "Indrajith Sukumaran",
    titles: [],
    color: "#127c86",
    logo: "assets/logos/kerala-strikers.png",
    squad: [
      "Indrajith Sukumaran (C)",
      "Kunchacko Boban",
      "Unni Mukundan",
      "Rajeev Pillai",
      "Arjun Nandakumar",
      "Vivek Gopan",
      "Saiju Kurup",
      "Manikuttan",
    ],
  },
  {
    slug: "vels-chennai-kings",
    short: "CK",
    name: "Vels Chennai Kings",
    industry: "Tamil Cinema",
    captain: "Arya",
    titles: [2011, 2012],
    color: "#1a3a8a",
    logo: "assets/logos/vels-chennai-kings.png",
    squad: [
      "Arya (C)",
      "Vikranth Santhosh",
      "Adhav Kannadasan",
      "Jiiva",
      "Vishnu Vishal",
      "Shanthnu Bhagyaraj",
      "Prithivi",
      "Dasarathi",
    ],
  },
  {
    slug: "mumbai-heroes",
    short: "MH",
    name: "Mumbai Heroes",
    industry: "Hindi Cinema (Bollywood)",
    captain: "Saqib Saleem",
    titles: [2019],
    color: "#1b5fb5",
    logo: "assets/logos/mumbai-heroes.png",
    squad: [
      "Saqib Saleem (C)",
      "Riteish Deshmukh",
      "Bobby Deol",
      "Shabir Ahluwalia",
      "Sohail Khan",
      "Sharad Kelkar",
      "Aftab Shivdasani",
      "Apoorva Lakhia",
    ],
  },
  {
    slug: "punjab-de-sher",
    short: "PS",
    name: "Punjab De Sher",
    industry: "Punjabi Cinema",
    captain: "Sonu Sood",
    titles: [2025],
    color: "#b8431c",
    logo: "assets/logos/punjab-de-sher.png",
    squad: [
      "Sonu Sood (C)",
      "Hardy Sandhu",
      "Jassie Gill",
      "Dakssh Ajit Singh",
      "Binnu Dhillon",
      "Ninja",
      "Babbal Rai",
      "Gavie Chahal",
    ],
  },
  {
    slug: "bhojpuri-dabanggs",
    short: "BD",
    name: "Bhojpuri Dabanggs",
    industry: "Bhojpuri Cinema",
    captain: "Manoj Tiwari",
    titles: [],
    color: "#7b2d8e",
    logo: "assets/logos/bhojpuri-dabanggs.png",
    squad: [
      "Manoj Tiwari (C)",
      "Dinesh Lal Yadav",
      "Ravi Kishan",
      "Pravesh Lal Yadav",
      "Vikrant Singh",
      "Aditya Ojha",
      "Uday Tiwari",
      "Asghar Khan",
    ],
  },
];

// every ccl seasons data imprt from google ai
const SEASONS = {
  2026: {
    seasonName: "CCL 2026 (Season 11)",
    champion: "Karnataka Bulldozers",
    runnerUp: "Bengal Tigers",
    note: "Verified 2026 final results, top-4 standings, and player leaders.",
    points: [
      { team: "Karnataka Bulldozers", m: 3, w: 3, l: 0, pts: 6.0, nrr: "+1.298"},
      { team: "Bengal Tigers", m: 3, w: 3, l: 0, pts: 6.0, nrr: "+0.416" },
      { team: "Kerala Strikers", m: 3, w: 2, l: 1, pts: 4.0, nrr: "+0.080" },
      { team: "Vels Chennai Kings", m: 3, w: 1, l: 2, pts: 2.0, nrr: "+0.891" },
      { team: "Punjab De Sher", m: 3, w: 1, l: 2, pts: 2.0, nrr: "-0.240" },
      { team: "Telugu Warriors", m: 3, w: 1, l: 2, pts: 2.0, nrr: "-0.485" },
      { team: "Bhojpuri Dabanggs", m: 3, w: 1, l: 2, pts: 2.0, nrr: "-0.610" },
      { team: "Mumbai Heroes", m: 3, w: 0, l: 3, pts: 0.0, nrr: "-1.140" },
    ],
    stats: {
      batters: [
        [322, "Vikranth Santhosh", "Vels Chennai Kings"],
        [247, "Jammy Banerjee", "Bengal Tigers"],
        [238, "Rajeev Hanu", "Karnataka Bulldozers"],
        [194, "Darling Krishna", "Karnataka Bulldozers"],
        [181, "Akhil Akkineni", "Telugu Warriors"],
      ],
      bowlers: [
        [9, "Adhav Kannadasan", "Vels Chennai Kings"],
        [9, "Rahul Mazumder", "Bengal Tigers"],
        [8, "Vikranth Santhosh", "Vels Chennai Kings"],
        [7, "Dakssh Ajit Singh", "Punjab De Sher"],
        [7, "Karan Aryan", "Karnataka Bulldozers"],
      ],
      rankings: [
        [748, "Vikranth Santhosh", "Vels Chennai Kings"],
        [540, "Jammy Banerjee", "Bengal Tigers"],
        [475, "Rahul Mazumder", "Bengal Tigers"],
        [442, "Rajeev Hanu", "Karnataka Bulldozers"],
        [410, "Adhav Kannadasan", "Vels Chennai Kings"],
      ],
    },
  },
  2025: {
    seasonName: "CCL 2025 (Season 10)",
    champion: "Punjab De Sher",
    runnerUp: "Vels Chennai Kings",
    note: "Punjab De Sher captured the 2025 title.",
    points: [
      { team: "Punjab De Sher", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.182" },
      { team: "Vels Chennai Kings", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.745" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.612" },
      { team: "Bengal Tigers", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.195" },
      { team: "Telugu Warriors", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.110" },
      { team: "Mumbai Heroes", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.490" },
      { team: "Kerala Strikers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.780" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.310" },
    ],
    stats: {
      batters: [
        [295, "Hardy Sandhu", "Punjab De Sher"],
        [264, "Vikranth Santhosh", "Vels Chennai Kings"],
        [221, "Rajeev Hanu", "Karnataka Bulldozers"],
        [208, "Jammy Banerjee", "Bengal Tigers"],
      ],
      bowlers: [
        [11, "Dakssh Ajit Singh", "Punjab De Sher"],
        [9, "Karan Aryan", "Karnataka Bulldozers"],
        [8, "Rahul Mazumder", "Bengal Tigers"],
        [7, "Adhav Kannadasan", "Vels Chennai Kings"],
      ],
      rankings: [
        [690, "Hardy Sandhu", "Punjab De Sher"],
        [612, "Vikranth Santhosh", "Vels Chennai Kings"],
        [534, "Dakssh Ajit Singh", "Punjab De Sher"],
        [488, "Rajeev Hanu", "Karnataka Bulldozers"],
      ],
    },
  },
  2024: {
    seasonName: "CCL 2024 (Season 9)",
    champion: "Bengal Tigers",
    runnerUp: "Karnataka Bulldozers",
    note: "Bengal Tigers lifted their maiden CCL championship in 2024.",
    points: [
      { team: "Bengal Tigers", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.340" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.920" },
      { team: "Mumbai Heroes", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.415" },
      { team: "Telugu Warriors", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.180" },
      { team: "Punjab De Sher", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.225" },
      { team: "Vels Chennai Kings", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.540" },
      { team: "Kerala Strikers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.810" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.280" },
    ],
    stats: {
      batters: [
        [310, "Jammy Banerjee", "Bengal Tigers"],
        [278, "Darling Krishna", "Karnataka Bulldozers"],
        [240, "Saqib Saleem", "Mumbai Heroes"],
        [215, "Akhil Akkineni", "Telugu Warriors"],
      ],
      bowlers: [
        [10, "Rahul Mazumder", "Bengal Tigers"],
        [9, "Karan Aryan", "Karnataka Bulldozers"],
        [8, "Shabir Ahluwalia", "Mumbai Heroes"],
        [7, "Prince Cecil", "Telugu Warriors"],
      ],
      rankings: [
        [715, "Jammy Banerjee", "Bengal Tigers"],
        [630, "Rahul Mazumder", "Bengal Tigers"],
        [590, "Darling Krishna", "Karnataka Bulldozers"],
        [510, "Saqib Saleem", "Mumbai Heroes"],
      ],
    },
  },
  2023: {
    seasonName: "CCL 2023 (Season 8)",
    champion: "Telugu Warriors",
    runnerUp: "Bhojpuri Dabanggs",
    note: "Telugu Warriors clinched their 3rd CCL trophy in 2023.",
    points: [
      { team: "Telugu Warriors", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.410" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.805" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.690" },
      { team: "Mumbai Heroes", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.055" },
      { team: "Punjab De Sher", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.340" },
      { team: "Bengal Tigers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.620" },
      { team: "Vels Chennai Kings", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.880" },
      { team: "Kerala Strikers", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.120" },
    ],
    stats: {
      batters: [
        [334, "Akhil Akkineni", "Telugu Warriors"],
        [289, "Uday Tiwari", "Bhojpuri Dabanggs"],
        [252, "Pradeep Bogadi", "Karnataka Bulldozers"],
        [210, "Saqib Saleem", "Mumbai Heroes"],
      ],
      bowlers: [
        [11, "Raghu", "Telugu Warriors"],
        [9, "Asghar Khan", "Bhojpuri Dabanggs"],
        [8, "Karan Aryan", "Karnataka Bulldozers"],
        [7, "Shabir Ahluwalia", "Mumbai Heroes"],
      ],
      rankings: [
        [760, "Akhil Akkineni", "Telugu Warriors"],
        [645, "Uday Tiwari", "Bhojpuri Dabanggs"],
        [570, "Raghu", "Telugu Warriors"],
        [520, "Pradeep Bogadi", "Karnataka Bulldozers"],
      ],
    },
  },
  2019: {
    seasonName: "CCL 2019 (Season 7)",
    champion: "Mumbai Hereos",
    runnerUp: "Karnataka Bulldozers",
    note: "Mumbai Hereos won their first CCL title in 2019.",
    points: [
      { team: "Mumbai Heroes", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.120" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.840" },
      { team: "Telugu Warriors", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.310" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.080" },
      { team: "Bengal Tigers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.590" },
      { team: "Vels Chennai Kings", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.150" },
    ],
    stats: {
      batters: [
        [268, "Saqib Saleem", "Mumbai Heroes"],
        [241, "Rajeev Hanu", "Karnataka Bulldozers"],
        [198, "Akhil Akkineni", "Telugu Warriors"],
      ],
      bowlers: [
        [9, "Shabir Ahluwalia", "Mumbai Heroes"],
        [8, "Jayram Karthik", "Karnataka Bulldozers"],
        [7, "Thaman S", "Telugu Warriors"],
      ],
      rankings: [
        [680, "Saqib Saleem", "Mumbai Heroes"],
        [610, "Shabir Ahluwalia", "Mumbai Heroes"],
        [540, "Rajeev Hanu", "Karnataka Bulldozers"],
      ],
    },
  },
  2016: {
    seasonName: "CCL 2016 (Season 6)",
    champion: "Telugu Warriors",
    runnerUp: "Karnataka Bulldozers",
    note: "Back-to-back titles for Telugu Warriors in 2015 and 2016.",
    points: [
      { team: "Telugu Warriors", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.260" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.870" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.440" },
      { team: "Bengal Tigers", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.090" },
      { team: "Mumbai Heroes", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.260" },
      { team: "Vels Chennai Kings", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.510" },
      { team: "Kerala Strikers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.820" },
      { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.070" },
    ],
    stats: {
      batters: [
        [284, "Akhil Akkineni", "Telugu Warriors"],
        [255, "Rajeev Hanu", "Karnataka Bulldozers"],
        [214, "Vikranth Santhosh", "Vels Chennai Kings"],
      ],
      bowlers: [
        [10, "Sachin Joshi", "Telugu Warriors"],
        [8, "Kiccha Sudeep", "Karnataka Bulldozers"],
        [8, "Asghar Khan", "Bhojpuri Dabanggs"],
      ],
      rankings: [
        [702, "Akhil Akkineni", "Telugu Warriors"],
        [615, "Rajeev Hanu", "Karnataka Bulldozers"],
        [560, "Sachin Joshi", "Telugu Warriors"],
      ],
    },
  },
  2015: {
    seasonName: "CCL 2015 (Season 5)",
    champion: "Telugu Warriors",
    runnerUp: "Vels Chennai Kings",
    note: "Telugu Warriors captured their first CCL championship in 2015.",
    points: [
      { team: "Telugu Warriors", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.190" },
      { team: "Vels Chennai Kings", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.740" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.520" },
      { team: "Mumbai Heroes", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.110" },
      { team: "Kerala Strikers", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.180" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.650" },
      { team: "Bengal Tigers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.810" },
      { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-0.920" },
    ],
    stats: {
      batters: [
        [276, "Akhil Akkineni", "Telugu Warriors"],
        [249, "Vishnu Vishal", "Vels Chennai Kings"],
        [218, "Pradeep Bogadi", "Karnataka Bulldozers"],
      ],
      bowlers: [
        [9, "Raghu", "Telugu Warriors"],
        [8, "Vikranth Santhosh", "Vels Chennai Kings"],
        [7, "Rajeev Pillai", "Kerala Strikers"],
      ],
      rankings: [
        [688, "Akhil Akkineni", "Telugu Warriors"],
        [602, "Vishnu Vishal", "Vels Chennai Kings"],
        [545, "Raghu", "Telugu Warriors"],
      ],
    },
  },
  2014: {
    seasonName: "CCL 2014 (Season 4)",
    champion: "Karnataka Bulldozers",
    runnerUp: "Kerala Strikers",
    note: "Karnataka Bulldozers defended their title unbeaten in 2014.",
    points: [
      { team: "Karnataka Bulldozers", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.480" },
      { team: "Kerala Strikers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.690" },
      { team: "Mumbai Heroes", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.410" },
      { team: "Telugu Warriors", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.150" },
      { team: "Vels Chennai Kings", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.190" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.640" },
      { team: "Bengal Tigers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.890" },
      { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.010" },
    ],
    stats: {
      batters: [
        [291, "Rajeev Hanu", "Karnataka Bulldozers"],
        [245, "Rajeev Pillai", "Kerala Strikers"],
        [220, "Aftab Shivdasani", "Mumbai Heroes"],
      ],
      bowlers: [
        [10, "Pradeep Bogadi", "Karnataka Bulldozers"],
        [8, "Arjun Nandakumar", "Kerala Strikers"],
        [7, "Shabir Ahluwalia", "Mumbai Heroes"],
      ],
      rankings: [
        [710, "Rajeev Hanu", "Karnataka Bulldozers"],
        [632, "Pradeep Bogadi", "Karnataka Bulldozers"],
        [585, "Rajeev Pillai", "Kerala Strikers"],
      ],
    },
  },
  2013: {
    seasonName: "CCL 2013 (Season 3)",
    champion: "Karnataka Bulldozers",
    runnerUp: "Telugu Warriors",
    note: "Karnataka Bulldozers won their first CCL trophy in 2013.",
    points: [
      { team: "Karnataka Bulldozers", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.310" },
      { team: "Telugu Warriors", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.780" },
      { team: "Vels Chennai Kings", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.220" },
      { team: "Kerala Strikers", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.040" },
      { team: "Mumbai Heroes", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.290" },
      { team: "Bhojpuri Dabanggs", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.610" },
      { team: "Bengal Tigers", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.080" },
    ],
    stats: {
      batters: [
        [280, "Kiccha Sudeep", "Karnataka Bulldozers"],
        [248, "Venkatesh Daggubati", "Telugu Warriors"],
        [219, "Vikranth Santhosh", "Vels Chennai Kings"],
      ],
      bowlers: [
        [9, "Jayram Karthik", "Karnataka Bulldozers"],
        [8, "Raghu", "Telugu Warriors"],
        [7, "Vishnu Vishal", "Vels Chennai Kings"],
      ],
      rankings: [
        [695, "Kiccha Sudeep", "Karnataka Bulldozers"],
        [620, "Venkatesh Daggubati", "Telugu Warriors"],
        [565, "Jayram Karthik", "Karnataka Bulldozers"],
      ],
    },
  },
  2012: {
    seasonName: "CCL 2012 (Season 2)",
    champion: "Vels Chennai Kings",
    runnerUp: "Karnataka Bulldozers",
    note: "Chennai Rhinos (now Vels Chennai Kings) defended their inaugural title in 2012.",
    points: [
      { team: "Vels Chennai Kings", m: 4, w: 4, l: 0, pts: 8, nrr: "+1.240" },
      { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.820" },
      { team: "Mumbai Heroes", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.180" },
      { team: "Telugu Warriors", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.120" },
      { team: "Kerala Strikers", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.640" },
      { team: "Bengal Tigers", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.190" },
    ],
    stats: {
      batters: [
        [274, "Vikranth Santhosh", "Vels Chennai Kings"],
        [242, "Rajeev Hanu", "Karnataka Bulldozers"],
        [205, "Riteish Deshmukh", "Mumbai Heroes"],
      ],
      bowlers: [
        [9, "Vishnu Vishal", "Vels Chennai Kings"],
        [8, "Pradeep Bogadi", "Karnataka Bulldozers"],
        [7, "Sohail Khan", "Mumbai Heroes"],
      ],
      rankings: [
        [670, "Vikranth Santhosh", "Vels Chennai Kings"],
        [612, "Vishnu Vishal", "Vels Chennai Kings"],
        [558, "Rajeev Hanu", "Karnataka Bulldozers"],
      ],
    },
  },
  2011: {
    seasonName: "CCL 2011 (Inaugural Season 1)",
    champion: "Vels Chennai Kings",
    runnerUp: "Karnataka Bulldozers",
    note: "Inaugural 4-team CCL season won by Chennai Rhinos (now Vels Chennai Kings).",
    points: [
      { team: "Vels Chennai Kings", m: 3, w: 3, l: 0, pts: 6, nrr: "+1.150" },
      { team: "Karnataka Bulldozers", m: 3, w: 2, l: 1, pts: 4, nrr: "+0.490" },
      { team: "Telugu Warriors", m: 3, w: 1, l: 2, pts: 2, nrr: "-0.340" },
      { team: "Mumbai Heroes", m: 3, w: 0, l: 3, pts: 0, nrr: "-1.220" },
    ],
    stats: {
      batters: [
        [228, "Vikranth Santhosh", "Vels Chennai Kings"],
        [196, "Kiccha Sudeep", "Karnataka Bulldozers"],
        [174, "Venkatesh Daggubati", "Telugu Warriors"],
      ],
      bowlers: [
        [7, "Vishnu Vishal", "Vels Chennai Kings"],
        [6, "Pradeep Bogadi", "Karnataka Bulldozers"],
        [5, "Sohail Khan", "Mumbai Heroes"],
      ],
      rankings: [
        [590, "Vikranth Santhosh", "Vels Chennai Kings"],
        [530, "Kiccha Sudeep", "Karnataka Bulldozers"],
        [480, "Vishnu Vishal", "Vels Chennai Kings"],
      ],
    },
  },
};

const SEASON_YEARS = Object.keys(SEASONS).map(Number).sort((a, b) => a - b);

const MATCHES = [
  {
    season: 2026,
    stage: "Final",
    date: "01 Feb 2026",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    t1: "Bengal Tigers",
    s1: "129/10 (20)",
    t2: "Karnataka Bulldozers",
    s2: "130/4 (16.4)",
    result: "Karnataka Bulldozers won by 6 wickets",
  },
  {
    season: 2026,
    stage: "Semi-Final 2",
    date: "31 Jan 2026",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    t1: "Vels Chennai Kings",
    s1: "160/10 (19.5)",
    t2: "Karnataka Bulldozers",
    s2: "161/7 (19.5)",
    result: "Karnataka Bulldozers won by 3 wickets",
  },
  {
    season: 2026,
    stage: "Semi-Final 1",
    date: "31 Jan 2026",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    t1: "Kerala Strikers",
    s1: "177/6 (20)",
    t2: "Bengal Tigers",
    s2: "178/5 (19.4)",
    result: "Bengal Tigers won by 5 wickets",
  },
  {
    season: 2026,
    stage: "League · Match 4",
    date: "17 Jan 2026",
    venue: "ACA-VDCA Stadium, Visakhapatnam",
    t1: "Telugu Warriors",
    s1: "168/7 (20)",
    t2: "Punjab De Sher",
    s2: "152/9 (20)",
    result: "Telugu Warriors won by 16 runs",
  },
  {
    season: 2026,
    stage: "League · Match 3",
    date: "17 Jan 2026",
    venue: "ACA-VDCA Stadium, Visakhapatnam",
    t1: "Mumbai Heroes",
    s1: "155/8 (20)",
    t2: "Kerala Strikers",
    s2: "156/6 (19.2)",
    result: "Kerala Strikers won by 4 wickets",
  },
  {
    season: 2025,
    stage: "Final",
    date: "02 Mar 2025",
    venue: "Rajiv Gandhi Intl Stadium, Hyderabad",
    t1: "Punjab De Sher",
    s1: "184/5 (20)",
    t2: "Vels Chennai Kings",
    s2: "171/8 (20)",
    result: "Punjab De Sher won by 13 runs",
  },
  {
    season: 2024,
    stage: "Final",
    date: "17 Mar 2024",
    venue: "Greenfield Stadium, Thiruvananthapuram",
    t1: "Bengal Tigers",
    s1: "169/6 (20)",
    t2: "Karnataka Bulldozers",
    s2: "157/9 (20)",
    result: "Bengal Tigers won by 12 runs",
  },
  {
    season: 2023,
    stage: "Final",
    date: "19 Mar 2023",
    venue: "ACA-VDCA Stadium, Visakhapatnam",
    t1: "Telugu Warriors",
    s1: "176/4 (20)",
    t2: "Bhojpuri Dabanggs",
    s2: "161/8 (20)",
    result: "Telugu Warriors won by 15 runs",
  },
];

const NEWS = [
  {
    id: 1,
    date: "02 Feb 2026",
    tag: "Champions",
    title:
      "Karnataka Bulldozers lift their 3rd CCL trophy with clinical win over Bengal Tigers",
    summary:
      "Kiccha Sudeep’s side chased down 130 in 16.4 overs in front of a packed Bengaluru crowd.",
    body: "Karnataka Bulldozers delivered a dominant all-round display in the CCL 2026 Final, bowling Bengal Tigers out for 129 before cruising to 130/4 with 20 balls to spare. This marks Karnataka Bulldozers’ third Celebrity Cricket League title (2013, 2014, 2026).",
  },
  {
    id: 2,
    date: "15 Nov 2026",
    tag: "Wild Card 2027",
    title: "CCL 2027 Regional Trials announced across 11 Indian cities",
    summary:
      "Aspiring cricketers can register for Leg 1 and Leg 2 regional trials to earn a Wild Card franchise spot.",
    body: "The Celebrity Cricket League has opened pan-India Wild Card 2027 registrations across Bengaluru, Chennai, Hyderabad, Mumbai, Delhi, Kolkata, Kochi, Trivandrum, Vijayawada, Visakhapatnam, and Chandigarh. Selected players will join celebrity squads for the upcoming season.",
  },
  {
    id: 3,
    date: "02 Jan 2026",
    tag: "Squad Update",
    title: "Saqib Saleem takes charge as Mumbai Heroes captain",
    summary:
      "Actor Saqib Saleem leads Mumbai Heroes with a blend of experienced stars and energetic all-rounders.",
    body: "Bollywood actor Saqib Saleem stepped into the captaincy role for Mumbai Heroes, guiding the squad alongside Riteish Deshmukh, Bobby Deol, and Shabir Ahluwalia throughout the 2026 campaign.",
  },
  {
    id: 4,
    date: "10 Jan 2026",
    tag: "Franchise",
    title:
      "Chennai Rhinos rebrand as Vels Chennai Kings in iconic yellow jersey",
    summary:
      "The two-time champions unveiled a refreshed identity and bold yellow kit ahead of CCL 2026.",
    body: "Two-time CCL champions Chennai Rhinos entered the new era as Vels Chennai Kings, sporting a striking yellow jersey while Vikranth Santhosh topped the tournament run charts with 322 runs.",
  },
];

// Merch all jesrsey and caps
const MERCH = TEAMS.flatMap((team) => [
  {
    id: `jersey-${team.slug}`,
    type: "Jersey",
    team: team.name,
    short: team.short,
    color: team.color,
    name: `${team.name} Official Match Jersey`,
    price: 1299,
    img: `assets/merch/jersey-${team.slug}.png`,
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: `cap-${team.slug}`,
    type: "Cap",
    team: team.name,
    short: team.short,
    color: team.color,
    name: `${team.name} Official Fan Cap`,
    price: 499,
    img: `assets/merch/cap-${team.slug}.png`,
    sizes: ["Free Size (Adjustable)"],
  },
]);

// ccl youtube data from the meta using Google Gemini AI
const V = [
  [
    "d8swmihlhWE",
    "CCL 2026 Champions Karnataka Bulldozers | Full Match UNCUT",
    "2026-11-25",
    "Full match",
    ["Karnataka Bulldozers"],
    [2026],
  ],
  [
    "1aR40gJRfrM",
    "BT vs KS Semi-Final Clash! Who Made It To The Finals? | CCL Highlights",
    "2026-11-28",
    "Full match",
    ["Bengal Tigers", "Kerala Strikers"],
    [2026],
  ],
  [
    "Kj3qkzlTvBU",
    "Telugu Warriors vs Punjab De Sher Highlights | CCL 2026 – Match 4",
    "2026-01-17",
    "Highlights",
    ["Telugu Warriors", "Punjab De Sher"],
    [2026],
  ],
  [
    "NUsCuklN0nI",
    "Mumbai Heroes vs Kerala Strikers | Thrilling Match Highlights",
    "2026-11-25",
    "Highlights",
    ["Mumbai Heroes", "Kerala Strikers"],
    [2026],
  ],
  [
    "xVj1FUOVxj8",
    "Vikranth's Explosive 56 Runs in Just 30 Balls! | Chennai Rhinos",
    "2026-11-25",
    "Highlights",
    ["Vels Chennai Kings"],
    [2026],
  ],
  [
    "BpX5HEuk35Y",
    "Epic Cricket Moments! CCL Champions 2025 & 2026 Compilation",
    "2026-11-27",
    "Epic moments",
    ["Punjab De Sher", "Karnataka Bulldozers"],
    [2025, 2026],
  ],
  [
    "7LmJCao9WKQ",
    "Sonu Sood Smashes Back-to-Back SIXES! What a Power-Hitting Show",
    "2026-11-28",
    "Epic moments",
    ["Punjab De Sher", "Mumbai Heroes"],
    [2026],
  ],
  [
    "rR5xFbEWV4M",
    "Kiccha Sudeep's Lightning Fast Stumping Shocks Jisshu Sengupta!",
    "2026-11-26",
    "Epic moments",
    ["Karnataka Bulldozers", "Bengal Tigers"],
    [2026],
  ],
  [
    "4i8aSbRhlqk",
    "Rishab Shetty Reacts as Arya Dismisses Kiccha Sudeep with Stunning Stumping!",
    "2026-11-27",
    "Epic moments",
    ["Karnataka Bulldozers", "Vels Chennai Kings"],
    [2026],
  ],
  [
    "9X4TPthAX2o",
    "Venkatesh's Epic Celebration After Akhil Akkineni's Stunning Stumping",
    "2026-11-24",
    "Epic moments",
    ["Telugu Warriors", "Bhojpuri Dabanggs"],
    [2026],
  ],
  [
    "EPLn1UvYGFo",
    "Akhil Akkineni's All-Round Brilliance! Telugu Warriors Cheer Him On",
    "2026-11-29",
    "Fan moments",
    ["Telugu Warriors", "Vels Chennai Kings"],
    [2026],
  ],
  [
    "sozjTlSSw3I",
    "Kriti Sanon Cheers for Mumbai Heroes at Celebrity Cricket League!",
    "2026-11-28",
    "Fan moments",
    ["Mumbai Heroes"],
    [2026],
  ],
  [
    "PAxhL0oJI0g",
    "Venkatesh's Disappointed Reaction to Telugu Warriors' Misfield!",
    "2026-11-27",
    "Fan moments",
    ["Telugu Warriors", "Bhojpuri Dabanggs"],
    [2026],
  ],
  [
    "km2wK6ia9tw",
    "Arya & Regina Cassandra Enjoy Chennai Rhinos' Explosive Batting!",
    "2026-11-26",
    "Fan moments",
    ["Vels Chennai Kings", "Punjab De Sher"],
    [2026],
  ],
  [
    "t4r38nN1zh8",
    "Bobby Deol & Huma Qureshi Enjoy Mumbai Heroes vs Chennai Rhinos Match",
    "2026-11-26",
    "Fan moments",
    ["Mumbai Heroes", "Vels Chennai Kings"],
    [2026],
  ],
  [
    "ZKE9I6tloVA",
    "Salman Khan's Priceless Reactions During Mumbai Heroes Match!",
    "2026-11-24",
    "Fan moments",
    ["Mumbai Heroes"],
    [2026],
  ],
].map(([id, t, d, f, tm, s]) => ({ id, t, d, f, tm, s }));

//import_from_string
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const fmt = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
const teamByName = (name) => TEAMS.find((t) => t.name === name) || TEAMS[0];
const thumb = (v) => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

function logoHTML(team, small = false) {
  return `<div class="logo-box${small ? " sm" : ""}" style="border-color:${team.color}">
    <img src="${team.logo}" alt="${esc(team.name)} logo" onerror="this.remove();this.parentNode.textContent='${team.short}'">
  </div>`;
}

// merch
function merchFallbackSVG(item) {
  if (item.type === "Jersey") {
    return `<svg viewBox="0 0 140 140" width="130" height="130" aria-hidden="true">
      <path d="M42 22 L56 16 Q70 28 84 16 L98 22 L124 44 L108 66 L98 58 L98 122 L42 122 L42 58 L32 66 L16 44 Z" fill="${item.color}" stroke="#14124a" stroke-width="3"/>
      <text x="70" y="76" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="900" font-family="Roboto,Arial">${item.short}</text>
      <text x="70" y="96" text-anchor="middle" fill="#ffd166" font-size="10" font-weight="700" font-family="Roboto,Arial">CCL 2027</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 160 120" width="140" height="105" aria-hidden="true">
    <path d="M26 74 C26 36 52 24 80 24 C108 24 128 38 130 74 Z" fill="${item.color}" stroke="#14124a" stroke-width="3"/>
    <path d="M20 74 Q84 62 146 82 Q104 94 20 82 Z" fill="#14124a"/>
    <text x="78" y="60" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="900" font-family="Roboto,Arial">${item.short}</text>
  </svg>`;
}

//cards_for_background_images
function videoCard(v) {
  return `<button class="card" data-id="${v.id}">
    <div class="th" style="background-image:url(${thumb(v)})"></div>
    <h3>${esc(v.t)}</h3>
    <small>${v.f} · ${fmt(v.d)}</small>
  </button>`;
}

function teamCardHTML(team) {
  const titleText = team.titles.length
    ? `Titles (${team.titles.length}): ${team.titles.join(", ")}`
    : "Contender · Seeking maiden title";
  return `<div class="team-card" style="background:linear-gradient(155deg,${team.color},#14124a)">
    <div class="team-top">
      ${logoHTML(team)}
      <div>
        <h3>${esc(team.name)}</h3>
        <div class="team-meta">${esc(team.industry)}</div>
      </div>
    </div>
    <div class="team-meta"><b>Captain:</b> ${esc(team.captain)}</div>
    <div class="team-titles">${titleText}</div>
    <button class="btn full-btn" type="button" data-squad="${team.slug}">View Squad</button>
  </div>`;
}

function merchCardHTML(item) {
  const svgFallback = encodeURIComponent(merchFallbackSVG(item));
  return `<div class="merch-card">
    <div class="merch-img">
      <span class="merch-badge">${item.type}</span>
      <img src="${item.img}" alt="${esc(item.name)}" onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${svgFallback}'">
    </div>
    <div class="merch-body">
      <h3>${esc(item.name)}</h3>
      <div class="merch-price">₹${item.price.toLocaleString("en-IN")}</div>
      <select id="sz-${item.id}" aria-label="Select size for ${esc(item.name)}">
        ${item.sizes.map((s) => `<option value="${s}">${s}</option>`).join("")}
      </select>
      <button class="btn red" type="button" data-add-cart="${item.id}">Add to Cart</button>
    </div>
  </div>`;
}

//inner html
$("#tick").innerHTML = [...V.slice(0, 8), ...V.slice(0, 8)]
  .map((v) => `<span><b>${v.f}</b> ${esc(v.t)}</span>`)
  .join("");

$("#stories").innerHTML = V.slice(0, 5)
  .map(
    (v) =>
      `<a class="item" href="#archive" data-open="${v.id}"><b>${esc(v.t)}</b><small>${v.f} · ${fmt(v.d)}</small></a>`,
  )
  .join("");

$("#scores").innerHTML = MATCHES.slice(0, 3)
  .map(
    (m) =>
      `<div class="score"><span class="t">${m.t1}</span><span class="s">${m.s1} v ${m.s2}</span><span class="t">${m.t2}</span><small>${m.stage} · ${m.date} · ${m.result}</small></div>`,
  )
  .join("");

$("#home-teams").innerHTML = TEAMS.slice(0, 4).map(teamCardHTML).join("");
$("#all-teams").innerHTML = TEAMS.map(teamCardHTML).join("");

$("#home-pts").innerHTML = SEASONS[2026].points
  .slice(0, 4)
  .map(
    (p, i) =>
      `<div class="pt"><h3>${p.team}</h3><div class="n">${i + 1}</div><dl><div><dd>${p.pts}</dd>Points</div><div><dd>${p.m}</dd>Played</div><div><dd>${p.w}</dd>Won</div><div><dd class="g">${p.nrr}</dd>NRR</div></dl></div>`,
  )
  .join("");

function renderStatsBlocks(seasonObj, targetSelector) {
  const groups = [
    ["Top Batters", "runs", seasonObj.stats.batters],
    ["Top Bowlers", "wkts", seasonObj.stats.bowlers],
    ["MVP Rankings", "pts", seasonObj.stats.rankings],
  ];
  $(targetSelector).innerHTML = groups
    .map(
      ([heading, unit, list]) =>
        `<div><h3 style="margin-bottom:12px;font-size:22px">${heading}</h3>${list
          .map(
            ([val, player, team]) =>
              `<div class="st"><em>${val}<small> ${unit}</small></em><div>${esc(player)}<span class="st-team">${esc(team)}</span></div></div>`,
          )
          .join("")}</div>`,
    )
    .join("");
}
renderStatsBlocks(SEASONS[2026], "#home-stats");

$("#home-merch").innerHTML = MERCH.slice(0, 4).map(merchCardHTML).join("");
$("#home-arch").innerHTML = V.slice(0, 4).map(videoCard).join("");
$("#footer-teams").innerHTML = TEAMS.map(
  (t) => `<a href="#teams" data-squad="${t.slug}">${t.name}</a>`,
).join("");

//matches page
const opt = (id, label, list) =>
  ($(id).innerHTML =
    `<option value="">${label}</option>` +
    list.map((x) => `<option value="${x}">${x}</option>`).join(""));

opt("#ms-season", "All Seasons", [...new Set(MATCHES.map((m) => m.season))]);
opt(
  "#ms-team",
  "All Teams",
  TEAMS.map((t) => t.name),
);

function drawMatches() {
  const s = $("#ms-season").value;
  const t = $("#ms-team").value;
  const list = MATCHES.filter(
    (m) => (!s || String(m.season) === s) && (!t || m.t1 === t || m.t2 === t),
  );
  $("#match-list").innerHTML = list.length
    ? list
        .map(
          (m) => `<div class="match-card">
        <div class="match-top"><span>${m.season} · ${m.stage}</span><span>${m.date}</span></div>
        <div class="match-vs">
          <div><b>${m.t1}</b><div class="sc">${m.s1}</div></div>
          <span style="color:var(--orange);font-weight:900">VS</span>
          <div><b>${m.t2}</b><div class="sc">${m.s2}</div></div>
        </div>
        <div class="match-res"><b>${m.result}</b><br><small style="color:var(--muted)">${m.venue}</small></div>
      </div>`,
        )
        .join("")
    : `<p class="empty">No matches found for this filter.</p>`;
}
$("#ms-season").onchange = drawMatches;
$("#ms-team").onchange = drawMatches;
$("#ms-reset").onclick = () => {
  $("#ms-season").value = "";
  $("#ms-team").value = "";
  drawMatches();
};
drawMatches();

// for points table 2011-2026
let activePtYear = 2026;
$("#pt-year").innerHTML = SEASON_YEARS.map(
  (y) => `<option value="${y}">${SEASONS[y].seasonName}</option>`,
).join("");

function renderPointsYear(year) {
  activePtYear = Number(year);
  $("#pt-year").value = String(activePtYear);
  const s = SEASONS[activePtYear];
  $("#pt-subtitle").textContent = s.note;
  $("#pt-champ").innerHTML =
    `<span><b>${s.seasonName}</b></span><span>Champion: <b>${s.champion}</b></span><span>Runner-Up: <b>${s.runnerUp}</b></span>`;
  $("#pt-year-btns").innerHTML = SEASON_YEARS.map(
    (y) =>
      `<button class="year-btn${y === activePtYear ? " active" : ""}" type="button" data-pt-year="${y}">${y}</button>`,
  ).join("");
  $("#pt-body").innerHTML = s.points
    .map((row, idx) => {
      const tm = teamByName(row.team);
      const isChamp = row.team === s.champion;
      const nrrClass = String(row.nrr).startsWith("-") ? "nrr-neg" : "nrr-pos";
      return `<tr class="${idx < 4 ? "top-row" : ""}">
        <td>${idx + 1}</td>
        <td><div class="tbl-team">${logoHTML(tm, true)}<span>${esc(row.team)}${isChamp ? " ★" : ""}</span></div></td>
        <td>${row.m}</td>
        <td>${row.w}</td>
        <td>${row.l}</td>
        <td><b>${row.pts}</b></td>
        <td class="${nrrClass}">${row.nrr}</td>
      </tr>`;
    })
    .join("");
}
$("#pt-year").onchange = (e) => renderPointsYear(e.target.value);
renderPointsYear(2026);

// stats (2011–2026)
let activeStYear = 2026;
$("#st-year").innerHTML = SEASON_YEARS.map(
  (y) => `<option value="${y}">${SEASONS[y].seasonName}</option>`,
).join("");

function renderStatsYear(year) {
  activeStYear = Number(year);
  $("#st-year").value = String(activeStYear);
  const s = SEASONS[activeStYear];
  $("#st-subtitle").textContent = s.note;
  $("#st-champ").innerHTML =
    `<span><b>${s.seasonName}</b></span><span>Champion: <b>${s.champion}</b></span><span>Top Scorer: <b>${s.stats.batters[0][1]} (${s.stats.batters[0][0]} runs)</b></span>`;
  $("#st-year-btns").innerHTML = SEASON_YEARS.map(
    (y) =>
      `<button class="year-btn${y === activeStYear ? " active" : ""}" type="button" data-st-year="${y}">${y}</button>`,
  ).join("");
  renderStatsBlocks(s, "#all-stats");
}
$("#st-year").onchange = (e) => renderStatsYear(e.target.value);
renderStatsYear(2026);

// archive_filters
opt("#fs", "All seasons", [2026, 2025]);
opt(
  "#ft",
  "All teams",
  TEAMS.map((t) => t.name),
);
opt("#ff", "All formats", [...new Set(V.map((v) => v.f))]);

function drawArchive() {
  const s = $("#fs").value,
    t = $("#ft").value,
    f = $("#ff").value,
    q = $("#fq").value.toLowerCase();
  const L = V.filter(
    (v) =>
      (!s || v.s.includes(+s)) &&
      (!t || v.tm.includes(t)) &&
      (!f || v.f === f) &&
      (!q || v.t.toLowerCase().includes(q)),
  );
  $("#arch").innerHTML = L.map(videoCard).join("");
  $("#none").hidden = L.length > 0;
  $("#count").textContent = `${L.length} of ${V.length} videos`;
}
["#fs", "#ft", "#ff"].forEach((i) => ($(i).onchange = drawArchive));
$("#fq").oninput = drawArchive;
$("#fr").onclick = () => {
  ["#fs", "#ft", "#ff", "#fq"].forEach((i) => ($(i).value = ""));
  drawArchive();
};
drawArchive();

// news_and_about
$("#news-list").innerHTML = NEWS.map(
  (n) => `<article class="news-card">
    <div><span class="tag">${n.tag}</span> <small style="color:var(--muted);margin-left:8px">${n.date}</small></div>
    <h3>${esc(n.title)}</h3>
    <p>${esc(n.summary)}</p>
    <button class="btn" type="button" data-news="${n.id}" style="margin-top:auto">Read Story</button>
  </article>`,
).join("");

$("#honor-body").innerHTML = SEASON_YEARS.map((y) => {
  const s = SEASONS[y];
  return `<tr>
    <td>${s.seasonName}</td>
    <td><b>${y}</b></td>
    <td><b>${s.champion}</b></td>
    <td>${s.runnerUp}</td>
    <td><button class="btn" style="color:var(--navy);border-color:var(--navy);padding:5px 10px;font-size:12px" type="button" data-jump-year="${y}">View Table</button></td>
  </tr>`;
}).join("");

//merch_and_cart
opt(
  "#mf-team",
  "All 8 Teams",
  TEAMS.map((t) => t.name),
);

function drawMerch() {
  const tp = $("#mf-type").value;
  const tm = $("#mf-team").value;
  const list = MERCH.filter(
    (item) => (!tp || item.type === tp) && (!tm || item.team === tm),
  );
  $("#merch-grid").innerHTML = list.map(merchCardHTML).join("");
}
$("#mf-type").onchange = drawMerch;
$("#mf-team").onchange = drawMerch;
$("#mf-reset").onclick = () => {
  $("#mf-type").value = "";
  $("#mf-team").value = "";
  drawMerch();
};
drawMerch();

let cart = JSON.parse(localStorage.getItem("ccl_cart") || "[]");

function saveCart() {
  localStorage.setItem("ccl_cart", JSON.stringify(cart));
  const totalQty = cart.reduce((sum, x) => sum + x.qty, 0);
  $("#cart-count").textContent = totalQty;
  $("#cart-count-2").textContent = totalQty;
}

function renderCartModal() {
  $("#cart-msg").hidden = true;
  if (!cart.length) {
    $("#cart-items").innerHTML =
      `<p class="sub">Your cart is empty. Add a Team Jersey or Cap from Merchandise!</p>`;
    $("#cart-total").textContent = "₹0";
    return;
  }
  const total = cart.reduce((sum, x) => sum + x.price * x.qty, 0);
  $("#cart-items").innerHTML = cart
    .map(
      (item, idx) => `<div class="cart-row">
      <div><b>${esc(item.name)}</b><br><small style="color:var(--muted)">Size: ${esc(item.size)} · ₹${item.price}</small></div>
      <div class="cart-ctrl">
        <button type="button" data-cart-dec="${idx}">-</button>
        <span>${item.qty}</span>
        <button type="button" data-cart-inc="${idx}">+</button>
        <button type="button" data-cart-del="${idx}">✕</button>
      </div>
    </div>`,
    )
    .join("");
  $("#cart-total").textContent = `₹${total.toLocaleString("en-IN")}`;
}
saveCart();

//modals_click_handlers
const dlg = $("#dlg"),
  squadDlg = $("#squad-dlg"),
  newsDlg = $("#news-dlg"),
  cartDlg = $("#cart-dlg"),
  wcDlg = $("#wc-dlg");

function playVideo(id) {
  const v = V.find((x) => x.id === id);
  if (!v) return;
  $("#dt").textContent = v.t;
  $("#fr2").src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  dlg.showModal();
}

function stopVideo() {
  $("#fr2").src = "";
  dlg.close();
}
$("#dc").onclick = stopVideo;
dlg.addEventListener("close", () => ($("#fr2").src = ""));
dlg.addEventListener("click", (e) => {
  if (e.target === dlg) stopVideo();
});

$("#sq-close").onclick = () => squadDlg.close();
$("#nw-close").onclick = () => newsDlg.close();
$("#cart-close").onclick = () => cartDlg.close();
$("#wc-close").onclick = () => wcDlg.close();

$("#open-cart").onclick = () => {
  renderCartModal();
  cartDlg.showModal();
};
$("#open-cart-2").onclick = () => {
  renderCartModal();
  cartDlg.showModal();
};
$("#open-wc").onclick = () => {
  $("#wc-msg").hidden = true;
  wcDlg.showModal();
};

$("#cart-checkout").onclick = () => {
  if (!cart.length) return;
  cart = [];
  saveCart();
  renderCartModal();
  $("#cart-msg").textContent =
    "Demo order placed! Thank you for supporting your CCL franchise.";
  $("#cart-msg").hidden = false;
};

$("#wc-form").onsubmit = (e) => {
  e.preventDefault();
  const name = $("#wc-name").value.trim();
  const city = $("#wc-city").value;
  $("#wc-msg").textContent =
    `registration received for ${name} (${city}). details will be shared with the selected franchise if shortlisted.`;
  $("#wc-msg").hidden = false;
  e.target.reset();
};

document.addEventListener("click", (e) => {
  const vid = e.target.closest("[data-id]");
  if (vid) return playVideo(vid.dataset.id);

  const openVid = e.target.closest("[data-open]");
  if (openVid) {
    e.preventDefault();
    return playVideo(openVid.dataset.open);
  }

  const wcBtn = e.target.closest("[data-open-wc]");
  if (wcBtn) {
    $("#wc-msg").hidden = true;
    return wcDlg.showModal();
  }

  const ptBtn = e.target.closest("[data-pt-year]");
  if (ptBtn) return renderPointsYear(ptBtn.dataset.ptYear);

  const stBtn = e.target.closest("[data-st-year]");
  if (stBtn) return renderStatsYear(stBtn.dataset.stYear);

  const jumpYear = e.target.closest("[data-jump-year]");
  if (jumpYear) {
    renderPointsYear(jumpYear.dataset.jumpYear);
    location.hash = "#points";
    return;
  }

  const sq = e.target.closest("[data-squad]");
  if (sq) {
    const team = TEAMS.find((t) => t.slug === sq.dataset.squad);
    if (!team) return;
    $("#sq-title").textContent = `${team.name} — Squad`;
    $("#sq-body").innerHTML =
      `<div class="team-top" style="margin-bottom:14px">${logoHTML(team)}<div><b>${team.industry}</b><br><small style="color:var(--muted)">Captain: ${team.captain}</small></div></div>
      <div class="squad-list">${team.squad.map((p) => `<div class="squad-item">${esc(p)}</div>`).join("")}</div>`;
    return squadDlg.showModal();
  }

  const nw = e.target.closest("[data-news]");
  if (nw) {
    const story = NEWS.find((n) => String(n.id) === nw.dataset.news);
    if (!story) return;
    $("#nw-title").textContent = story.tag;
    $("#nw-body").innerHTML =
      `<h3 style="margin-bottom:8px">${esc(story.title)}</h3><p style="color:var(--muted);font-size:13px;margin-bottom:14px">${story.date}</p><p style="line-height:1.6">${esc(story.body)}</p>`;
    return newsDlg.showModal();
  }

  const add = e.target.closest("[data-add-cart]");
  if (add) {
    const item = MERCH.find((m) => m.id === add.dataset.addCart);
    if (!item) return;
    const sizeEl = $(`#sz-${item.id}`);
    const size = sizeEl ? sizeEl.value : item.sizes[0];
    const existing = cart.find((c) => c.id === item.id && c.size === size);
    if (existing) existing.qty += 1;
    else
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        size,
        qty: 1,
      });
    saveCart();
    add.textContent = "Added to Cart ✓";
    setTimeout(() => (add.textContent = "Add to Cart"), 900);
    return;
  }

  const inc = e.target.closest("[data-cart-inc]");
  if (inc) {
    cart[+inc.dataset.cartInc].qty += 1;
    saveCart();
    return renderCartModal();
  }

  const dec = e.target.closest("[data-cart-dec]");
  if (dec) {
    const i = +dec.dataset.cartDec;
    cart[i].qty -= 1;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    saveCart();
    return renderCartModal();
  }

  const del = e.target.closest("[data-cart-del]");
  if (del) {
    cart.splice(+del.dataset.cartDel, 1);
    saveCart();
    return renderCartModal();
  }
});

// hash routing
const VIEWS = [
  "home",
  "teams",
  "matches",
  "points",
  "stats",
  "archive",
  "news",
  "merch",
  "about",
];

function route() {
  const hash = location.hash.replace("#", "") || "home";
  const target = VIEWS.includes(hash) ? hash : "home";
  VIEWS.forEach((v) => {
    const viewEl = $(`#v-${v}`);
    const navEl = $(`#n-${v}`);
    if (viewEl) viewEl.classList.toggle("on", v === target);
    if (navEl) navEl.classList.toggle("on", v === target);
  });
  if (hash !== "wildcard") window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
