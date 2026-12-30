import mongoose from 'mongoose';
import { randomUUID } from 'crypto';

const Schema = mongoose.Schema;

const EmployeeSchema = new Schema({
  employeeNum: String,
  firstName: String,
  lastName: String,
  address: String,
  phoneNum: String,
  email: String,
}, { _id: false });

const TeamSchema = new Schema({
  _id: { type: String, default: () => `DEV-${randomUUID()}` },
  name: { type: String, required: true },
  typeOfTeam: { type: String, required: true },
  employees: [EmployeeSchema],
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('Team', TeamSchema, 'developerTeams');