import { useParams } from "react-router-dom";

export default function TripDetails() {
  const { id } = useParams();
  return <div>trip details id: {id}</div>;
}
