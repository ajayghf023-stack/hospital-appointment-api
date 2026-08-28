import { createPatient } from "./patients";
import { createDoctor } from "./doctors";
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
} from "./appointments";
import prisma from "./lib/prisma";

async function runTests() {
  console.log("--- Starting Tests ---");
  const doc = await createDoctor({
    name: "Dr. Test",
    specialty: "Dermatology",
    email: `test.doc.${Date.now()}@hospital.io`,
  });
  console.log("Created Doctor:", doc.name);
  const patient = await createPatient({
    name: "Test Patient",
    email: `test.pat.${Date.now()}@example.com`,
  });
  console.log("Created Patient:", patient.name);
  const appointment = await bookAppointment(
    patient.id,
    doc.id,
    new Date(Date.now() + 86400000),
    "Skin checkup",
  );
  console.log("Booked Appointment ID:", appointment.id);
  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log("Full Appointment fetched for:", fullAppointment.patient.name);
  const upcoming = await getDoctorUpcomingAppointments(doc.id);
  console.log("Upcoming appointments for doctor:", upcoming.length);
  console.log("--- Tests Completed Successfully ---");
}

runTests()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
