export const DEMO_USERS = [
  {
    id: 'USR001',
    username: 'admin',
    password: 'admin123',
    fullName: 'Administrator',
    role: 'admin',
    email: 'admin@studenthub.local',
  },
  {
    id: 'USR002',
    username: 'guru',
    password: 'guru123',
    fullName: 'Dewi Anggraini, S.Pd.',
    role: 'teacher',
    email: 'guru@studenthub.local',
  },
  {
    id: 'USR003',
    username: 'siswa',
    password: 'siswa123',
    fullName: 'Ahmad Rizky',
    role: 'student',
    studentId: 'STD001',
    email: 'siswa@studenthub.local',
  },
];

export const INITIAL_STUDENTS = [
  { id: 'STD001', nis: '2026001', name: 'Ahmad Rizky', className: 'XI RPL 1', address: 'Citeureup, Bogor', phone: '081234567801' },
  { id: 'STD002', nis: '2026002', name: 'Nadia Putri', className: 'XI RPL 1', address: 'Gunung Putri, Bogor', phone: '081234567802' },
  { id: 'STD003', nis: '2026003', name: 'Fajar Ramadhan', className: 'XI RPL 1', address: 'Cibinong, Bogor', phone: '081234567803' },
  { id: 'STD004', nis: '2026004', name: 'Siti Aulia', className: 'XI RPL 2', address: 'Cileungsi, Bogor', phone: '081234567804' },
  { id: 'STD005', nis: '2026005', name: 'Rafi Pratama', className: 'XI RPL 2', address: 'Jonggol, Bogor', phone: '081234567805' },
  { id: 'STD006', nis: '2026006', name: 'Intan Permata', className: 'X RPL 1', address: 'Sukaraja, Bogor', phone: '081234567806' },
  { id: 'STD007', nis: '2026007', name: 'Dimas Saputra', className: 'X RPL 1', address: 'Babakan Madang, Bogor', phone: '081234567807' },
  { id: 'STD008', nis: '2026008', name: 'Nabila Zahra', className: 'X RPL 2', address: 'Klapanunggal, Bogor', phone: '081234567808' },
];

export const ROLE_LABELS = {
  admin: 'Administrator',
  teacher: 'Guru',
  student: 'Siswa',
};
