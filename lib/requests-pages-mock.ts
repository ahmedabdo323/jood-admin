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
  previousVolunteer: boolean;
  /** Long text; shown in detail modal. */
  otherInterests?: string;
}

export const PROJECT_REQUESTS_MOCK_ROWS: ProjectRequestRow[] = [
  {
    id: "1",
    fullName: "Fathi fayez fathi",
    phone: "+201550395389",
    city: "Maadi",
    projectDomain: "تبرعات نقدية",
    projectValue: 10000,
    projectDuration: "شهر",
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
    fullName: "ffffffffff ttttttttttt",
    birthDate: "09/01/2001",
    qualification: "fdfdfsdf",
    organization: "tererererer",
    email: "farer@fdsfsdfdsf.com",
    phone: "555555555",
    requestDate: "2026/02/11",
    previousVolunteer: true,
    otherInterests: "11111111111111111",
  },
];
