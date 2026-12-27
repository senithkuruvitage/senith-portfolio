export type Project = {
  id: string
  name: string
  category: 'Web' | 'Networking' | 'Games' | 'Learning'
  status: string
  summary: string
  contribution: string
  technologies: string[]
  repository?: string
  demo?: string
  image?: string
  video?: string
  videoPoster?: string
  captions?: string
}

export const projects: Project[] = [
  { id: 'hari', name: 'Hari Maga AI', category: 'Web', status: 'Team project', summary: 'A multilingual digital experience for Sri Lankan public services.', contribution: 'Led UI/UX design and implemented the frontend, collaborating with the project team.', technologies: ['HTML', 'CSS', 'JavaScript'], repository: 'https://github.com/teldigi5-wq/harimaga-ai' },
  { id: 'network', name: 'Network Studio', category: 'Networking', status: 'Collaborative project', summary: 'A desktop network learning and packet analysis tool for training new engineers.', contribution: 'Designed the UI/UX and frontend, integrated Wireshark packet capture, and tested the Linux build for a project initiated by a teammate.', technologies: ['Go', 'Wireshark', 'Networking'] },
  { id: 'ceylon', name: 'CEYLON: Legacy of Kingdoms', category: 'Games', status: 'In development', summary: 'A historical Sri Lankan strategy game exploring kingdoms, settlements and governance.', contribution: 'Game design and Unity development.', technologies: ['Unity', 'C#'], repository: 'https://github.com/senithkuruvitage/CEYLON-Legacy-of-Kingdoms-unity' },
  { id: 'classora', name: 'CLASSORA', category: 'Web', status: 'In development', summary: 'An institute management system exploring class administration, attendance and RFID.', contribution: 'System design and full-stack development.', technologies: ['React', 'TypeScript', 'PostgreSQL'] },
  { id: 'exit', name: 'The Last Exit', category: 'Games', status: 'Project prototype', summary: 'A 2D science-fiction game project built in Godot.', contribution: 'Game development and interactive design.', technologies: ['Godot', 'GDScript'], repository: 'https://github.com/senithkuruvitage/the-last-exit' },
  { id: 'c', name: 'C Programming Journey', category: 'Learning', status: 'Learning in progress', summary: 'A structured record of C programming exercises and computer science foundations.', contribution: 'Personal study and programming practice.', technologies: ['C', 'Git', 'Vim'], repository: 'https://github.com/senithkuruvitage/C_Programming_Journey' },
]


