export interface ISkill {
  label: string;
  level: number;
}

export interface ISkillsCategory {
  title: string;
  skills: ISkill[];
}
