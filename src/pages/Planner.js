
import React, { useState } from "react";

function TravelPlanner({ destinations = [], setSelected = () => {} }) {
  const [people, setPeople] = useState(1);
  const [transport, setTransport] = useState(1500);
  const [food, setFood] = useState(600);
  const [accommodation, setAccommodation] = useState(1000);
  const [other, setOther] = useState(500);
  const [total, setTotal] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState("");

  // Calculate total cost
  const calculate = () => {
    const cost =
      (Number(transport || 0) +
        Number(food || 0) +
        Number(accommodation || 0) +
        Number(other || 0)) * people;

    setTotal(cost);
  };

  // Handle destination selection
  const handleDestination = (e) => {
    const name = e.target.value;
    setSelectedDestination(name);

    const destination = destinations.find(
      (d) => d.name === name
    );

    if (destination) {
      setSelected(destination);
    }
  };

  return (
    <section className="section planner-page">
      <h1>Travel Planner</h1>
      <p>Plan your trip & estimate your cost.</p>

      <div className="planner-layout">

        <div className="planner-form">
          <h3>Plan Your Journey</h3>

          <label>Destination</label>
          <select
            value={selectedDestination}
            onChange={handleDestination}
          >
            <option value="">Select Destination</option>

            {(destinations || []).map((d, index) => (
              <option key={d.name || index} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          <label>Travel Date</label>
          <input type="date" />

          <label>Return Date</label>
          <input type="date" />

          <label>Number of People</label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) =>
              setPeople(Math.max(1, Number(e.target.value) || 1))
            }
          />

          <label>Transport Cost (per person)</label>
          <input
            type="number"
            min="0"
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
          />

          <label>Food Cost (per person)</label>
          <input
            type="number"
            min="0"
            value={food}
            onChange={(e) => setFood(e.target.value)}
          />

          <label>Accommodation Cost (per person)</label>
          <input
            type="number"
            min="0"
            value={accommodation}
            onChange={(e) => setAccommodation(e.target.value)}
          />

          <label>Other Cost (per person)</label>
          <input
            type="number"
            min="0"
            value={other}
            onChange={(e) => setOther(e.target.value)}
          />

          <button onClick={calculate}>
            Calculate Cost
          </button>
        </div>

        <div className="cost-card">
          <h3>Estimated Cost Breakdown</h3>

          <p>
            Transport <strong>৳{(Number(transport || 0) * people).toLocaleString("en-BD")}</strong>
          </p>

          <p>
            Food <strong>৳{(Number(food || 0) * people).toLocaleString("en-BD")}</strong>
          </p>

          <p>
            Accommodation <strong>৳{(Number(accommodation || 0) * people).toLocaleString("en-BD")}</strong>
          </p>

          <p>
            Other <strong>৳{(Number(other || 0) * people).toLocaleString("en-BD")}</strong>
          </p>

          <hr />

          <h2>
            Total: ৳{total === null ? "0" : total.toLocaleString("en-BD")}
          </h2>

          <p>For {people} person(s)</p>
          <p>Plan Smart, Travel Happy!</p>
        </div>

      </div>
    </section>
  );
}

export default TravelPlanner;
