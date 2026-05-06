export interface ProjectRequestRow {
  id: string;
  fullName: string;
  phone: string;
  city: string;
  projectDomain: string;
  projectValue: number;
  projectDuration: string;
  requestDate: string;
}

export interface VolunteerFormRow {
  id: string;
  fullName: string;
  birthDate: string;
  qualification: string;
  organization: string;
  email: string;
  phone: string;
  requestDate: string;
}

export const PROJECT_REQUESTS_MOCK_ROWS: ProjectRequestRow[] = [
  {
    id: "1",
    fullName: "Fathi fayez fathi",
    phone: "201550395389+",
    city: "Maadi",
    projectDomain: "تبرعات نقديه",
    projectValue: 10000,
    projectDuration: "شهرين",
    requestDate: "19/02/2026",
  },
  {
    id: "2",
    fullName: "Fathi fayez fathi",
    phone: "201550395389+",
    city: "Maadi",
    projectDomain: "تبرعات نقديه",
    projectValue: 10000,
    projectDuration: "شهرين",
    requestDate: "19/02/2026",
  },
  {
    id: "3",
    fullName: "Fathi fayez fathi",
    phone: "201550395381+",
    city: "Maadi",
    projectDomain: "تبرعات نقديه",
    projectValue: 10000,
    projectDuration: "شهرين",
    requestDate: "19/02/2026",
  },
  {
    id: "4",
    fullName: "Fathi fayez fathi",
    phone: "201550395387+",
    city: "Damita",
    projectDomain: "تبرعات نقديه",
    projectValue: 10000,
    projectDuration: "شهرين",
    requestDate: "19/02/2026",
  },
  {
    id: "5",
    fullName: "Fathi fayez fathi",
    phone: "201550395381+",
    city: "Damita",
    projectDomain: "تبرعات نقديه",
    projectValue: 10000,
    projectDuration: "شهرين",
    requestDate: "19/02/2026",
  },
  {
    id: "6",
    fullName: "Fathi fayez fathi",
    phone: "201550395381+",
    city: "Damita",
    projectDomain: "تبرعات نقديه",
    projectValue: 10000,
    projectDuration: "شهرين",
    requestDate: "19/02/2026",
  },
  {
    id: "7",
    fullName: "Mahmoud ali",
    phone: "0501247895",
    city: "mbkjk",
    projectDomain: "njp;ikn",
    projectValue: 100,
    projectDuration: "5",
    requestDate: "19/02/2026",
  },
];

export const VOLUNTEER_FORMS_MOCK_ROWS: VolunteerFormRow[] = [
  {
    id: "1",
    fullName: "rrrrrrrrr ttttttttttt",
    birthDate: "2001/01/09",
    qualification: "fdrfdfsdf",
    organization: "tererererer",
    email: "farer@fdsfsdfsdfs.com",
    phone: "5555555555",
    requestDate: "2026/02/11",
  },
];
