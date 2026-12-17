/**
 * SEISCON 2027 committees, technical program committee and keynote speakers.
 * Committee rows: [name, affiliation]. Patron and Honorary Chairs are not announced yet.
 */
const IITG = "IIT Guwahati";
const NITW = "NIT Warangal";
const NITK = "NIT Kurukshetra";

export const committees = [
  ["General Chairs", [
    ["Prof. S. R. M. Prasanna", "Director, IIIT Dharwad"],
    ["Prof. David Choi", "Soongsil University, South Korea"],
    ["Prof. Kamesh Namuduri", "University of North Texas, Denton, USA"],
    ["Prof. Dhananjay Singh", "Penn State University, USA"],
  ]],
  ["Steering Committee", [
    ["Aryabratta Sahu", IITG],
    ["Prof. Jatoth Ravi Kumar", NITW],
    ["Prof. Raja Lakshmi", "IIT Hyderabad"],
    ["Prof. Hanumant Singh Shekhawat", IITG],
  ]],
  ["Organizing Chairs", [
    ["Prof. K L V Sai Prakash Sakuru", NITW],
    ["Prof. Hanumant Singh Shekhawat", IITG],
    ["Prof. Ritu Garg", NITK],
    ["Prof. Amandeep Kaur", NITK],
  ]],
  ["Technical Programme Chairs", [
    ["Ravindra Jha", IITG],
    ["Saurabh Kumar Pandey", "IIT Patna"],
    ["Mohit Mishra", "IIT Mandi"],
    ["Ayon Borthakur", IITG],
    ["Mukesh Kumar Saini", "IIT Ropar"],
    ["Sundar Vanka", "IIT Hyderabad"],
  ]],
  ["Publication Committee", [
    ["Ritu Garg", NITK],
    ["Nitesh Funde", "NIT Surat"],
  ]],
  ["Website Committee", [
    ["Amandeep Kaur", NITK],
    ["K L V Sai Prakash Sakuru", NITW],
  ]],
  ["Plenary Committee", [
    ["Gaurav Trivedi", IITG],
    ["Srinivasan Krishnaswamy", IITG],
  ]],
  ["Tutorial & Workshop Committee", [
    ["Chiranjib Sur", IITG],
    ["Madhu Vadali", "IIT Gandhinagar"],
  ]],
  ["Finance Committee", [
    ["Neeraj Goel", "IIT Ropar"],
    ["Ravindranath Adda", IITG],
  ]],
  ["Publicity Committee", [
    ["Priyankoo Sarmah", IITG],
    ["Vijaynath", "BIT Mesra"],
  ]],
  ["Industry Engagement and Sponsorship Committee", [
    ["Gaurav Trivedi", IITG],
    ["Ram Prakash Sharma", "NIT Arunachal Pradesh"],
    ["Prof. S Ramanarayana Reddy", "IGDTUW, New Delhi"],
  ]],
  ["Women in Engineering Committee", [
    ["Sonali Chauhan", IITG],
    ["Rashmi Dutta Baruah", IITG],
    ["Shikha Baghel", "IIT Jammu"],
  ]],
  ["Students and YP Committee", [
    ["Deepak Joshi", "NIT Surat"],
  ]],
  ["Student Travel Awards Committee", [
    ["Mahima Arrawatia", IITG],
    ["Himangi Kapoor", IITG],
  ]],
  ["Local Hospitality Committee", [
    ["Chayan Bhawal", IITG],
    ["Ashwini Sawant", IITG],
    ["Arun Tej", IITG],
  ]],
];

export const tpc = [
  ["Wesley De Neve", "Ghent University (Belgium) & Ghent University Global Campus (Korea)"],
  ["Joris Vankerschaver", "Ghent University Global Campus, South Korea"],
  ["Shodhan Rao", "Ghent University Global Campus, South Korea"],
  ["David (Bong Jun) Choi", "Soongsil University, South Korea"],
  ["Dhananjay Singh", "Penn State University, USA"],
  ["Madhusudhan Singh", "Penn State University, USA"],
  ["Yoon Seok Yang", "SUNY Korea, South Korea"],
  ["Siep Weiland", "TU Eindhoven, The Netherlands"],
  ["Gjerrit Meinsma", "University of Twente, The Netherlands"],
  ["Jan Pidanic", "University of Pardubice, Czech Republic"],
  ["Stephen Paine", "University of Cape Town, South Africa"],
  ["Dae-Ki Kang", "Dongseo University, South Korea"],
];

// photo: file in /public/people (optional; initials are shown without one).
export const speakers = [
  { name: "Dae-Ki Kang", from: "Dongseo University, South Korea" },
];
