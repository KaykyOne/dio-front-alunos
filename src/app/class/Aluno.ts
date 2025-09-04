class Aluno {
  constructor(
    public nome: string,
    public email: string,
    public idade: number,
    public id?: number // opcional
  ) {}
}

export default Aluno;
