import { useEffect, useState } from "react";

export function CakeList() {

  type CakeType = "chocolate" | "strawberry" | "drummer";

  interface Cake {
    id: number;
    name: string;
    price: number;
    meret: number;
    fajta: CakeType;
    lactoseFree: boolean;
  }

  const API_URL = "http://localhost:3000/cakes";

  const [cakes, setCakes] = useState<Cake[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const data = async () => {
      setLoading(true);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Network response error");
        }
        const cakesData: Cake[] = await response.json();
        setCakes(cakesData);
      } catch (err: Error | unknown) {
        setError(err instanceof Error ? err.message : "An unknown error occurred");
        console.error("Error fetching cakes:", error);
      } finally {
        setLoading(false);
      }
    };

    data();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <>
      <h2>Cake List</h2>
      {cakes.length === 0 ? (
        <p>No cakes available.</p>
      ) : (
        cakes.map((cake) => (
          <p key={cake.id}>
            {cake.name}
          </p>
        ))
      )}
    </>
  )
}