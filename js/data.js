/*
  All tournament data for CCL 
*/
const V = [
  ["0SS-GwA6fPw", "Karnataka Bulldozers vs Bengal Tigers Highlights | CCL 2026 - Grand Final", "2026-02-01", "Highlights", ["Karnataka Bulldozers", "Bengal Tigers"], [2026]],
  ["I8NHbrG4ONQ", "Karnataka Bulldozers vs Vels Chennai Kings | CCL Semi-Final 2", "2026-11-29", "Highlights", ["Karnataka Bulldozers", "Vels Chennai Kings"], [2026]],
  ["P7nMIXPGSho", "VELS Chennai Kings vs Mumbai Heroes Highlights | CCL 2026 - Match 12", "2026-01-27", "Highlights", ["Vels Chennai Kings", "Mumbai Heroes"], [2026]],
   ["NUsCuklN0nI", "Mumbai Heroes vs Kerala Strikers | Thrilling Match Highlights", "2026-11-25", "Highlights", ["Mumbai Heroes", "Kerala Strikers"], [2026]],
  ["xVj1FUOVxj8", "Vikranth's Explosive 56 Runs in Just 30 Balls! | Chennai Rhinos", "2026-11-25", "Highlights", ["Vels Chennai Kings"], [2026]]
    ["Kj3qkzlTvBU", "Telugu Warriors vs Punjab De Sher Highlights | CCL 2026 – Match 4", "2026-01-17", "Highlights", ["Telugu Warriors", "Punjab De Sher"], [2026]],
];

const CCL_DATA = {
  teams: [
    {
      id: "karnataka",
      name: "Karnataka Bulldozers",
      shortName: "KB",
      captain: "Kichcha Sudeep",
      logo: "assets/logos/karnataka-bulldozers.png",
      squad: [
        { name: "Kichcha Sudeep", role: "Batter / Wicketkeeper", captain: true, photo: "assets/players/kichcha-sudeep.jpg" },
        { name: "Rajeev Hanu", role: "All-Rounder", photo: "assets/players/rajeev-hanu.jpg" },
        { name: "Darling Krishna", role: "Batter", photo: "assets/players/darling-krishna.jpg" },
        { name: "Karan Aryan", role: "Bowler", photo: "assets/players/karan-aryan.jpg" },
        { name: "Pradeep Bogadi", role: "All-Rounder", photo: "assets/players/pradeep-bogadi.jpg" },
        { name: "Chandan Kumar", role: "Batter", photo: "assets/players/chandan-kumar.jpg" }
      ]
    },
    {
      id: "bengal",
      name: "Bengal Tigers",
      shortName: "BT",
      captain: "Jisshu Sengupta",
      logo: "assets/logos/bengal-tigers.png",
      squad: [
        { name: "Jisshu Sengupta", role: "All-Rounder", captain: true, photo: "assets/players/jisshu-sengupta.jpg" },
        { name: "Jammy Banerjee", role: "Batter", photo: "assets/players/jammy-banerjee.jpg" },
        { name: "Rahul Mazumder", role: "Bowler", photo: "assets/players/rahul-mazumder.jpg" },
        { name: "Joy Kumar Mukherjee", role: "Batter", photo: "assets/players/joy-mukherjee.jpg" },
        { name: "Ratnadip Ghosh", role: "Bowler", photo: "assets/players/ratnadip-ghosh.jpg" },
        { name: "Bonny Sengupta", role: "Batter", photo: "assets/players/bonny-sengupta.jpg" }
      ]
    },
    {
      id: "chennai",
      name: "Vels Chennai Kings",
      shortName: "VC",
      captain: "Vikranth Santhosh",
      logo: "assets/logos/vels-chennai-kings.png",
      squad: [
        { name: "Vikranth Santhosh", role: "All-Rounder", captain: true, photo: "assets/players/vikranth-santhosh.jpg" },
        { name: "Adhav Kannadasan", role: "Bowler", photo: "assets/players/adhav-kannadasan.jpg" },
        { name: "Jiiva", role: "Batter", photo: "assets/players/jiiva.jpg" },
        { name: "Shanthnu Bhagyaraj", role: "All-Rounder", photo: "assets/players/shanthnu.jpg" },
        { name: "Ashok Selvan", role: "Batter", photo: "assets/players/ashok-selvan.jpg" },
        { name: "Kalaiyarasan", role: "Bowler", photo: "assets/players/kalaiyarasan.jpg" }
      ]
    },
    {
      id: "telugu",
      name: "Telugu Warriors",
      shortName: "TW",
      captain: "Akhil Akkineni",
      logo: "assets/logos/telugu-warriors.png",
      squad: [
        { name: "Akhil Akkineni", role: "Batter", captain: true, photo: "assets/players/akhil-akkineni.jpg" },
        { name: "Ashwin Babu", role: "Batter", photo: "assets/players/ashwin-babu.jpg" },
        { name: "Thaman S", role: "All-Rounder", photo: "assets/players/thaman-s.jpg" },
        { name: "Sachin Joshi", role: "Batter", photo: "assets/players/sachin-joshi.jpg" },
        { name: "Prince Cecil", role: "All-Rounder", photo: "assets/players/prince-cecil.jpg" },
        { name: "Raghu", role: "Bowler", photo: "assets/players/raghu.jpg" }
      ]
    },
    {
      id: "kerala",
      name: "Kerala Strikers",
      shortName: "KS",
      captain: "Kunchacko Boban",
      logo: "assets/logos/kerala-strikers.png",
      squad: [
        { name: "Kunchacko Boban", role: "Batter", captain: true, photo: "assets/players/kunchacko-boban.jpg" },
        { name: "Unni Mukundan", role: "All-Rounder", photo: "assets/players/unni-mukundan.jpg" },
        { name: "Asif Ali", role: "Batter", photo: "assets/players/asif-ali.jpg" },
        { name: "Rajeev Pillai", role: "All-Rounder", photo: "assets/players/rajeev-pillai.jpg" },
        { name: "Saiju Kurup", role: "Bowler", photo: "assets/players/saiju-kurup.jpg" },
        { name: "Arjun Nandakumar", role: "Batter", photo: "assets/players/arjun-nandakumar.jpg" }
      ]
    },
    {
      id: "mumbai",
      name: "Mumbai Heroes",
      shortName: "MH",
      captain: "Saqib Saleem",
      logo: "assets/logos/mumbai-heroes.png",
      squad: [
        { name: "Saqib Saleem", role: "Batter", captain: true, photo: "assets/players/saqib-saleem.jpg" },
        { name: "Riteish Deshmukh", role: "Batter", photo: "assets/players/riteish-deshmukh.jpg" },
        { name: "Sohail Khan", role: "Bowler", photo: "assets/players/sohail-khan.jpg" },
        { name: "Shabbir Ahluwalia", role: "All-Rounder", photo: "assets/players/shabbir-ahluwalia.jpg" },
        { name: "Apoorva Lakhia", role: "Bowler", photo: "assets/players/apoorva-lakhia.jpg" },
        { name: "Freddy Daruwala", role: "All-Rounder", photo: "assets/players/freddy-daruwala.jpg" }
      ]
    },
    {
      id: "punjab",
      name: "Punjab De Sher",
      shortName: "PD",
      captain: "Sonu Sood",
      logo: "assets/logos/punjab-de-sher.png",
      squad: [
        { name: "Sonu Sood", role: "All-Rounder", captain: true, photo: "assets/players/sonu-sood.jpg" },
        { name: "Hardy Sandhu", role: "All-Rounder", photo: "assets/players/hardy-sandhu.jpg" },
        { name: "Binnu Dhillon", role: "Batter", photo: "assets/players/binnu-dhillon.jpg" },
        { name: "Jassie Gill", role: "Bowler", photo: "assets/players/jassie-gill.jpg" },
        { name: "Ninja", role: "Batter", photo: "assets/players/ninja.jpg" },
        { name: "Dev Kharoud", role: "Bowler", photo: "assets/players/dev-kharoud.jpg" }
      ]
    },
    {
      id: "bhojpuri",
      name: "Bhojpuri Dabanggs",
      shortName: "BD",
      captain: "Manoj Tiwari",
      logo: "assets/logos/bhojpuri-dabanggs.png",
      squad: [
        { name: "Manoj Tiwari", role: "All-Rounder", captain: true, photo: "assets/players/manoj-tiwari.jpg" },
        { name: "Ravi Kishan", role: "Batter", photo: "assets/players/ravi-kishan.jpg" },
        { name: "Dinesh Lal Yadav", role: "All-Rounder", photo: "assets/players/nirahua.jpg" },
        { name: "Pravesh Lal Yadav", role: "Bowler", photo: "assets/players/pravesh-lal.jpg" },
        { name: "Aditya Ojha", role: "Batter", photo: "assets/players/aditya-ojha.jpg" },
        { name: "Asgar Khan", role: "Bowler", photo: "assets/players/asgar-khan.jpg" }
      ]
    }
  ],

  matches: [
    {
      stage: "Knockout",
      label: "CCL 2026 • Final",
      date: "01 Feb 2026",
      team1: "Bengal Tigers",
      score1: "129/10 (20.0 ov)",
      team2: "Karnataka Bulldozers",
      score2: "130/4 (16.4 ov)",
      result: "Karnataka Bulldozers won by 6 Wickets"
    },
    {
      stage: "Knockout",
      label: "CCL 2026 • Semi Final 2",
      date: "31 Jan 2026",
      team1: "Vels Chennai Kings",
      score1: "160/10 (19.5 ov)",
      team2: "Karnataka Bulldozers",
      score2: "161/7 (19.5 ov)",
      result: "Karnataka Bulldozers won by 3 Wickets"
    },
    {
      stage: "Knockout",
      label: "CCL 2026 • Semi Final 1",
      date: "31 Jan 2026",
      team1: "Kerala Strikers",
      score1: "177/6 (20.0 ov)",
      team2: "Bengal Tigers",
      score2: "178/5 (19.4 ov)",
      result: "Bengal Tigers won by 5 Wickets"
    },
    {
      stage: "League",
      label: "CCL 2026 • League Match",
      date: "25 Jan 2026",
      team1: "Vels Chennai Kings",
      score1: "225/3 (20.0 ov)",
      team2: "Mumbai Heroes",
      score2: "166/10 (19.4 ov)",
      result: "Vels Chennai Kings won by 59 Runs"
    },
    {
      stage: "League",
      label: "CCL 2026 • League Match",
      date: "25 Jan 2026",
      team1: "Karnataka Bulldozers",
      score1: "202/9 (20.0 ov)",
      team2: "Bhojpuri Dabanggs",
      score2: "184/10 (20.0 ov)",
      result: "Karnataka Bulldozers won by 18 Runs"
    },
    {
      stage: "League",
      label: "CCL 2026 • League Match",
      date: "24 Jan 2026",
      team1: "Kerala Strikers",
      score1: "165/10 (17.4 ov)",
      team2: "Vels Chennai Kings",
      score2: "112/6 (15.0 ov)",
      result: "Kerala Strikers won by 10 Runs (D/L Method)"
    }
  ],

  seasons: {
    "2026": {
      seasonName: "CCL 2026 (Season 11)",
      champion: "Karnataka Bulldozers",
      runnerUp: "Bengal Tigers",
      note: "Verified 2026 final results, top-4 standings, and player leaders.",
      points: [
        { team: "Karnataka Bulldozers", m: 3, w: 3, l: 0, pts: 6, nrr: "+1.298" },
        { team: "Bengal Tigers", m: 3, w: 3, l: 0, pts: 6, nrr: "+0.416" },
        { team: "Kerala Strikers", m: 3, w: 2, l: 1, pts: 4, nrr: "+0.080" },
        { team: "Vels Chennai Kings", m: 3, w: 1, l: 2, pts: 2, nrr: "+0.891" },
        { team: "Punjab De Sher", m: 3, w: 1, l: 2, pts: 2, nrr: "-0.240" },
        { team: "Telugu Warriors", m: 3, w: 1, l: 2, pts: 2, nrr: "-0.485" },
        { team: "Bhojpuri Dabanggs", m: 3, w: 1, l: 2, pts: 2, nrr: "-0.610" },
        { team: "Mumbai Heroes", m: 3, w: 0, l: 3, pts: 0, nrr: "-1.140" }
      ],
      stats: {
        batters: [
          [322, "Vikranth Santhosh", "Vels Chennai Kings"],
          [247, "Jammy Banerjee", "Bengal Tigers"],
          [238, "Rajeev Hanu", "Karnataka Bulldozers"],
          [194, "Darling Krishna", "Karnataka Bulldozers"],
          [181, "Akhil Akkineni", "Telugu Warriors"]
        ],
        bowlers: [
          [9, "Adhav Kannadasan", "Vels Chennai Kings"],
          [9, "Rahul Mazumder", "Bengal Tigers"],
          [8, "Vikranth Santhosh", "Vels Chennai Kings"],
          [7, "Dakssh Ajit Singh", "Punjab De Sher"],
          [7, "Karan Aryan", "Karnataka Bulldozers"]
        ],
        rankings: [
          [748, "Vikranth Santhosh", "Vels Chennai Kings"],
          [540, "Jammy Banerjee", "Bengal Tigers"],
          [475, "Rahul Mazumder", "Bengal Tigers"],
          [442, "Rajeev Hanu", "Karnataka Bulldozers"],
          [410, "Adhav Kannadasan", "Vels Chennai Kings"]
        ]
      }
    },
    "2025": {
      seasonName: "CCL 2025 (Season 10)",
      champion: "Punjab De Sher",
      runnerUp: "Vels Chennai Kings",
      note: "Punjab De Sher captured the 2025 title.",
      points: [
        { team: "Bengal Tigers", m: 4, w: 4, l: 0, pts: 8, nrr: "+0.846" },
        { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+2.119" },
        { team: "Chennai Rhinos", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.074" },
        { team: "Punjab De Sher", m: 4, w: 2, l: 2, pts: 4, nrr: "-0.379" },
        { team: "Bhojpuri Dabanggs", m: 4, w: 1, l: 3, pts: 2, nrr: "+0.171" },
        { team: "Telugu Warriors", m: 4, w: 1, l: 3, pts: 2, nrr: "-0.998" },
        { team: "Mumbai Heroes", m: 4, w: 1, l: 3, pts: 2, nrr: "-1.734" }
      ],
      stats: {
        batters: [
          [295, "Hardy Sandhu", "Punjab De Sher"],
          [264, "Vikranth Santhosh", "Vels Chennai Kings"],
          [221, "Rajeev Hanu", "Karnataka Bulldozers"],
          [208, "Jammy Banerjee", "Bengal Tigers"]
        ],
        bowlers: [
          [11, "Dakssh Ajit Singh", "Punjab De Sher"],
          [9, "Karan Aryan", "Karnataka Bulldozers"],
          [8, "Rahul Mazumder", "Bengal Tigers"],
          [7, "Adhav Kannadasan", "Vels Chennai Kings"]
        ],
        rankings: [
          [690, "Hardy Sandhu", "Punjab De Sher"],
          [612, "Vikranth Santhosh", "Vels Chennai Kings"],
          [534, "Dakssh Ajit Singh", "Punjab De Sher"],
          [488, "Rajeev Hanu", "Karnataka Bulldozers"]
        ]
      }
    },
    "2024": {
      seasonName: "CCL 2024 (Season 9)",
      champion: "Bengal Tigers",
      runnerUp: "Karnataka Bulldozers",
      note: "Bengal Tigers lifted their maiden CCL championship in 2024.",
      points: [
        { team: "Karnataka Bulldozers", m: 4, w: 3, l: 1, pts: 6, nrr: "+1.375" },
        { team: "Bengal Tigers", m: 4, w: 3, l: 1, pts: 6, nrr: "+1.250" },
        { team: "Chennai Rhinos", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.934" },
        { team: "Mumbai Heroes", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.462" },
        { team: "Telugu Warriors", m: 4, w: 3, l: 1, pts: 6, nrr: "+0.456" },
        { team: "Kerala Strikers", m: 4, w: 1, l: 3, pts: 2, nrr: "-1.224" },
        { team: "Bhojpuri Dabanggs", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.560" },
        { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.815" }
      ],
      stats: {
        batters: [
          [310, "Jammy Banerjee", "Bengal Tigers"],
          [278, "Darling Krishna", "Karnataka Bulldozers"],
          [240, "Saqib Saleem", "Mumbai Heroes"],
          [215, "Akhil Akkineni", "Telugu Warriors"]
        ],
        bowlers: [
          [10, "Rahul Mazumder", "Bengal Tigers"],
          [9, "Karan Aryan", "Karnataka Bulldozers"],
          [8, "Shabbir Ahluwalia", "Mumbai Heroes"],
          [7, "Prince Cecil", "Telugu Warriors"]
        ],
        rankings: [
          [715, "Jammy Banerjee", "Bengal Tigers"],
          [630, "Rahul Mazumder", "Bengal Tigers"],
          [590, "Darling Krishna", "Karnataka Bulldozers"],
          [510, "Saqib Saleem", "Mumbai Heroes"]
        ]
      }
    },
    "2023": {
      seasonName: "CCL 2023 (Season 8)",
      champion: "Telugu Warriors",
      runnerUp: "Bhojpuri Dabanggs",
      note: "Telugu Warriors clinched their 3rd CCL trophy in 2023.",
      points: [
        { team: "Karnataka Bulldozers", m: 4, w: 4, l: 0, pts: 8, nrr: "+2.438" },
        { team: "Bhojpuri Dabanggs", m: 4, w: 4, l: 0, pts: 8, nrr: "+2.175" },
        { team: "Mumbai Heroes", m: 4, w: 3, l: 1, pts: 6, nrr: "-0.407" },
        { team: "Telugu Warriors", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.746" },
        { team: "Chennai Rhinos", m: 4, w: 2, l: 2, pts: 4, nrr: "+0.561" },
        { team: "Punjab De Sher", m: 4, w: 1, l: 3, pts: 2, nrr: "-1.689" },
        { team: "Bengal Tigers", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.276" },
        { team: "Kerala Strikers", m: 4, w: 0, l: 4, pts: 0, nrr: "-2.407" }
      ],
      stats: {
        batters: [
          [334, "Akhil Akkineni", "Telugu Warriors"],
          [289, "Uday Tiwari", "Bhojpuri Dabanggs"],
          [252, "Pradeep Bogadi", "Karnataka Bulldozers"],
          [210, "Saqib Saleem", "Mumbai Heroes"]
        ],
        bowlers: [
          [11, "Raghu", "Telugu Warriors"],
          [9, "Asgar Khan", "Bhojpuri Dabanggs"],
          [8, "Karan Aryan", "Karnataka Bulldozers"],
          [7, "Shabbir Ahluwalia", "Mumbai Heroes"]
        ],
        rankings: [
          [760, "Akhil Akkineni", "Telugu Warriors"],
          [645, "Uday Tiwari", "Bhojpuri Dabanggs"],
          [570, "Raghu", "Telugu Warriors"],
          [520, "Pradeep Bogadi", "Karnataka Bulldozers"]
        ]
      }
    },
    "2019": {
      seasonName: "CCL 2019 (Season 7)",
      champion: "Mumbai Heroes",
      runnerUp: "Karnataka Bulldozers",
      note: "Mumbai Heroes won their first CCL title in 2019.",
      points: [
        { team: "Mumbai Heroes", m: 3, w: 3, l: 0, pts: 6, nrr: null },
        { team: "Karnataka Bulldozers", m: 3, w: 2, l: 1, pts: 4, nrr: null },
        { team: "Bengal Tigers", m: 3, w: 2, l: 1, pts: 4, nrr: null },
        { team: "Bhojpuri Dabanggs", m: 3, w: 1, l: 1, pts: 3, nrr: null },
        { team: "Punjab De Sher", m: 3, w: 0, l: 2, pts: 1, nrr: null },
        { team: "Telugu Warriors", m: 3, w: 0, l: 3, pts: 0, nrr: null }
      ],
      stats: {
        batters: [
          [268, "Saqib Saleem", "Mumbai Heroes"],
          [241, "Rajeev Hanu", "Karnataka Bulldozers"],
          [198, "Akhil Akkineni", "Telugu Warriors"]
        ],
        bowlers: [
          [9, "Shabbir Ahluwalia", "Mumbai Heroes"],
          [8, "Jayram Karthik", "Karnataka Bulldozers"],
          [7, "Thaman S", "Telugu Warriors"]
        ],
        rankings: [
          [680, "Saqib Saleem", "Mumbai Heroes"],
          [610, "Shabbir Ahluwalia", "Mumbai Heroes"],
          [540, "Rajeev Hanu", "Karnataka Bulldozers"]
        ]
      }
    },
    "2016": {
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
        { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.070" }
      ],
      stats: {
        batters: [
          [284, "Akhil Akkineni", "Telugu Warriors"],
          [255, "Rajeev Hanu", "Karnataka Bulldozers"],
          [214, "Vikranth Santhosh", "Vels Chennai Kings"]
        ],
        bowlers: [
          [10, "Sachin Joshi", "Telugu Warriors"],
          [8, "Kichcha Sudeep", "Karnataka Bulldozers"],
          [8, "Asgar Khan", "Bhojpuri Dabanggs"]
        ],
        rankings: [
          [702, "Akhil Akkineni", "Telugu Warriors"],
          [615, "Rajeev Hanu", "Karnataka Bulldozers"],
          [560, "Sachin Joshi", "Telugu Warriors"]
        ]
      }
    },
    "2015": {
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
        { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-0.920" }
      ],
      stats: {
        batters: [
          [276, "Akhil Akkineni", "Telugu Warriors"],
          [249, "Vishnu Vishal", "Vels Chennai Kings"],
          [218, "Pradeep Bogadi", "Karnataka Bulldozers"]
        ],
        bowlers: [
          [9, "Raghu", "Telugu Warriors"],
          [8, "Vikranth Santhosh", "Vels Chennai Kings"],
          [7, "Rajeev Pillai", "Kerala Strikers"]
        ],
        rankings: [
          [688, "Akhil Akkineni", "Telugu Warriors"],
          [602, "Vishnu Vishal", "Vels Chennai Kings"],
          [545, "Raghu", "Telugu Warriors"]
        ]
      }
    },
    "2014": {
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
        { team: "Punjab De Sher", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.010" }
      ],
      stats: {
        batters: [
          [291, "Rajeev Hanu", "Karnataka Bulldozers"],
          [245, "Rajeev Pillai", "Kerala Strikers"],
          [220, "Aftab Shivdasani", "Mumbai Heroes"]
        ],
        bowlers: [
          [10, "Pradeep Bogadi", "Karnataka Bulldozers"],
          [8, "Arjun Nandakumar", "Kerala Strikers"],
          [7, "Shabbir Ahluwalia", "Mumbai Heroes"]
        ],
        rankings: [
          [710, "Rajeev Hanu", "Karnataka Bulldozers"],
          [632, "Pradeep Bogadi", "Karnataka Bulldozers"],
          [585, "Rajeev Pillai", "Kerala Strikers"]
        ]
      }
    },
    "2013": {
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
        { team: "Bengal Tigers", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.080" }
      ],
      stats: {
        batters: [
          [280, "Kichcha Sudeep", "Karnataka Bulldozers"],
          [248, "Venkatesh Daggubati", "Telugu Warriors"],
          [219, "Vikranth Santhosh", "Vels Chennai Kings"]
        ],
        bowlers: [
          [9, "Jayram Karthik", "Karnataka Bulldozers"],
          [8, "Raghu", "Telugu Warriors"],
          [7, "Vishnu Vishal", "Vels Chennai Kings"]
        ],
        rankings: [
          [695, "Kichcha Sudeep", "Karnataka Bulldozers"],
          [620, "Venkatesh Daggubati", "Telugu Warriors"],
          [565, "Jayram Karthik", "Karnataka Bulldozers"]
        ]
      }
    },
    "2012": {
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
        { team: "Bengal Tigers", m: 4, w: 0, l: 4, pts: 0, nrr: "-1.190" }
      ],
      stats: {
        batters: [
          [274, "Vikranth Santhosh", "Vels Chennai Kings"],
          [242, "Rajeev Hanu", "Karnataka Bulldozers"],
          [205, "Riteish Deshmukh", "Mumbai Heroes"]
        ],
        bowlers: [
          [9, "Vishnu Vishal", "Vels Chennai Kings"],
          [8, "Pradeep Bogadi", "Karnataka Bulldozers"],
          [7, "Sohail Khan", "Mumbai Heroes"]
        ],
        rankings: [
          [670, "Vikranth Santhosh", "Vels Chennai Kings"],
          [612, "Vishnu Vishal", "Vels Chennai Kings"],
          [558, "Rajeev Hanu", "Karnataka Bulldozers"]
        ]
      }
    },
    "2011": {
      seasonName: "CCL 2011 (Inaugural Season 1)",
      champion: "Vels Chennai Kings",
      runnerUp: "Karnataka Bulldozers",
      note: "Inaugural 4-team CCL season won by Chennai Rhinos (now Vels Chennai Kings).",
      points: [
        { team: "Vels Chennai Kings", m: 3, w: 3, l: 0, pts: 6, nrr: "+1.150" },
        { team: "Karnataka Bulldozers", m: 3, w: 2, l: 1, pts: 4, nrr: "+0.490" },
        { team: "Telugu Warriors", m: 3, w: 1, l: 2, pts: 2, nrr: "-0.340" },
        { team: "Mumbai Heroes", m: 3, w: 0, l: 3, pts: 0, nrr: "-1.220" }
      ],
      stats: {
        batters: [
          [228, "Vikranth Santhosh", "Vels Chennai Kings"],
          [196, "Kichcha Sudeep", "Karnataka Bulldozers"],
          [174, "Venkatesh Daggubati", "Telugu Warriors"]
        ],
        bowlers: [
          [7, "Vishnu Vishal", "Vels Chennai Kings"],
          [6, "Pradeep Bogadi", "Karnataka Bulldozers"],
          [5, "Sohail Khan", "Mumbai Heroes"]
        ],
        rankings: [
          [590, "Vikranth Santhosh", "Vels Chennai Kings"],
          [530, "Kichcha Sudeep", "Karnataka Bulldozers"],
          [480, "Vishnu Vishal", "Vels Chennai Kings"]
        ]
      }
    }
  },

  merch: [
    { id: "j-kb", name: "Karnataka Bulldozers Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-karnataka-bulldozers.png" },
    { id: "j-bt", name: "Bengal Tigers Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-bengal-tigers.png" },
    { id: "j-vc", name: "Vels Chennai Kings Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-vels-chennai-kings.png" },
    { id: "j-tw", name: "Telugu Warriors Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-telugu-warriors.png" },
    { id: "j-ks", name: "Kerala Strikers Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-kerala-strikers.png" },
    { id: "j-mh", name: "Mumbai Heroes Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-mumbai-heroes.png" },
    { id: "j-pd", name: "Punjab De Sher Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-punjab-de-sher.png" },
    { id: "j-bd", name: "Bhojpuri Dabanggs Official Jersey", type: "Jersey", price: 1299, img: "assets/merch/jersey-bhojpuri-dabanggs.png" },
    { id: "c-kb", name: "Karnataka Bulldozers Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-karnataka-bulldozers.png" },
    { id: "c-bt", name: "Bengal Tigers Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-bengal-tigers.png" },
    { id: "c-vc", name: "Vels Chennai Kings Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-vels-chennai-kings.png" },
    { id: "c-tw", name: "Telugu Warriors Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-telugu-warriors.png" },
    { id: "c-ks", name: "Kerala Strikers Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-kerala-strikers.png" },
    { id: "c-mh", name: "Mumbai Heroes Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-mumbai-heroes.png" },
    { id: "c-pd", name: "Punjab De Sher Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-punjab-de-sher.png" },
    { id: "c-bd", name: "Bhojpuri Dabanggs Fan Cap", type: "Cap", price: 599, img: "assets/merch/cap-bhojpuri-dabanggs.png" }
  ],

  news: [
    { date: "02 Feb 2026", title: "CCL 2027 Wild Card Phase 2 Trials Announced Across 15 Cities", summary: "Aspiring cricketers can now register for ₹1,499 to showcase their skills in the 12-ball selection trial." },
    { date: "20 Dec 2026", title: "CCL 2027 Wild Card Phase 2 Trials Announced Across 15 Cities", summary: "Aspiring cricketers can now register for ₹1,499 to showcase their skills in the 12-ball selection trial." },
    { date: "15 Jan 2026", title: "Saqib Saleem Takes Charge as Mumbai Heroes Captain", summary: "Mumbai Heroes unveil their updated leadership group ahead of the return to standard 20-over T20 cricket." }
  ],

  // videos: [
  //   { duration: "08:42", title: "CCL 2026 Final Highlights: Bengal Tigers vs Karnataka Bulldozers", desc: "Full match highlights from the championship clash." },
  //   { duration: "05:19", title: "Vikranth Santhosh's Tournament-Topping 322 Runs Montage", desc: "Every boundary and six from the leading run-scorer of CCL 2026." },
  //   { duration: "03:45", title: "Wild Card Phase 2 Trials: How the 12-Ball Selection Works", desc: "Coaches explain the 6 powerplay + 6 open-field ball evaluation." }
  // ],

  // Turn each row of V into an object the UI can use
videos: V.map(([youtubeId, title, date, category, teams]) => ({
  youtubeId,
  title,
  date,
  desc: `${category} • ${teams.join(" vs ")}`
})),

  gallery: [
    { img: "assets/WildCardLogo.jpg", caption: "CCL Wild Card Phase 2 Trials Official Announcement" },
    { img: "assets/CCLLogo.jpg", caption: "Celebrity Cricket League Official Crest & Season 12" },
    { img: "assets/HotStar-sponsor.png", caption: "Live Streaming Coverage Partner — JioHotstar" }
  ],

  guidelines: {
    format: {
      title: "Match Format — Standard T20",
      points: [
        "Standard T20 format (20 overs per side) with a mandatory 6-over powerplay.",
        "Returned in the 2026 season after prior T10 test-style formats."
      ]
    },
    stage: {
      title: "Tournament Stage & Semi-Finals",
      points: [
        "All 8 franchises compete in a round-robin league stage.",
        "The top four teams on the Points Table advance to the Semi-Finals."
      ]
    },
    weather: {
      title: "Weather & Rain Adjustments (D/L)",
      points: [
        "Rain-affected matches use Duckworth–Lewis (D/L) calculations to revise targets or decide official results."
      ]
    },
    wildcard: {
      title: "Wildcard Selection Trials Format",
      points: [
        "Participants face 12 balls total in front of official CCL coaches and team evaluators.",
        "Split into 6 balls during a powerplay field restriction and 6 balls afterward."
      ]
    }
  }
};
