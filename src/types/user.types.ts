interface IUser {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface RegisterBody {
  name: string;
  email: string;
  mobile: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

interface jwtPayload {
  userId: string;
  email?: string;
  name?: string;
}

export type { IUser, RegisterBody, LoginBody, jwtPayload };
