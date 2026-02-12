import axios from "axios";
import { ContactType } from "../_types/contact";

const API_URL = "http://localhost:3001";

//yahan userId lenge aur uss userId se bane hue jitne bhi contacts hain wo return ho jayenge
//yahan ek user ke banaye hue bohot saare contacts honge isliye response.data kiya direct not response.data[0].
export async function getContacts(userId: string) {
  const response = await axios.get(`${API_URL}/contacts?userId=${userId}`);
  return response.data;
}

//id use krke fetch krega asal mai id=contactId
export async function getContactById(id: string) {
  const response = await axios.get(`${API_URL}/contacts/${id}`);
  return response.data;
}

//contact create krne ke liye

export async function createContact(contact: ContactType) {
  const response = await axios.post(`${API_URL}/contacts`, contact);
  return response.data;
}

export async function updateContact(id: string, contact: ContactType) {
  const response = await axios.put(`${API_URL}/contacts/${id}`, contact);
  return response.data;
}

export async function deleteContact(id: string) {
  const response = await axios.delete(`${API_URL}/contacts/${id}`);
  return response.data;
}

//HAMARA CRUD API READY HAI AB USE KRTE HAIN CHALO