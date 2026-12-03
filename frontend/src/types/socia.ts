export type PublicSocia = {
  id: string;
  name: string;
  imageUrl: string;
  specialty: string;
  bio: string;
  portfolio: string[];
};
export type SociaDTO = PublicSocia;
export type SociaUser = {
  name: string;
  email: string;
  password: string;
  id: string;
  bio: string;
  role: string;
  specialty: string;
  portfolio: string[];
};