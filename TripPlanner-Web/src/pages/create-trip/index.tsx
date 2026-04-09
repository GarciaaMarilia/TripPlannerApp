import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { DateRange } from "react-day-picker";

import { getDisplayedDate } from "../../utils/formatDate";
import { DestinationAndDateStep } from "./steps/destination-and-date-step";

import plannerImg from "../../../public/assets/logo.svg";
import { saveTrip } from "../../services/create-trip-service";
import { useAuthStore } from "../../stores/authStore";

export function CreateTripPage() {
 const navigate = useNavigate();
 const [loading, setLoading] = useState<boolean>(false);
 const [destination, setDestination] = useState<string>("");

 const [eventStartAndEndDates, setEventStartAndEndDates] = useState<
  DateRange | undefined
 >();
 const { user } = useAuthStore();

 const displayedDate = getDisplayedDate(eventStartAndEndDates) as string;

 const createTrip = async () => {
  if (!user) return;
  try {
   setLoading(true);
   const tripData = {
    destination,
    id_user: user.id,
    eventStartAndEndDates,
    owner_name: user.name,
    owner_email: user.email,
   };
   console.log('tripData', tripData)
   const response = await saveTrip(tripData);
   if (response) {
    const tripId = response;
console.log('trip id', tripId)
    navigate(`/trips/${tripId}`);
   }
  } catch (error) {
   console.error(error);
  } finally {
   setLoading(false);
  }
 };

 return (
  <div className="h-screen flex items-center justify-center bg-pattern bg-no-repeat bg-center">
   <div className="max-w-3xl w-full px-6 text-center space-y-10">
    <div className="flex flex-col items-center gap-3">
     <img src={plannerImg} alt="plann.er" />
     <p className="text-zinc-300 text-lg">
      Invite your friends and plan your next trip!
     </p>
    </div>

    <form
     onSubmit={(e) => {
      e.preventDefault();
      createTrip();
     }}
    >
     <DestinationAndDateStep
      setConfirm={createTrip}
      setDestination={setDestination}
      eventStartAndEndDates={eventStartAndEndDates}
      setEventStartAndEndDates={setEventStartAndEndDates}
     />
    </form>

    <p className="text-sm text-zinc-500">
     By planning your trip with plann.er you automatically agree <br />
     to our{" "}
     <a className="text-zinc-300 underline" href="#">
      terms of use
     </a>{" "}
     and{" "}
     <a className="text-zinc-300 underline" href="#">
      privacy policies
     </a>
     .
    </p>
   </div>
  </div>
 );
}
