
import React, { useState, useEffect } from 'react';
import "./Dealers.css";
import "../assets/style.css";
import Header from '../Header/Header';
import review_icon from "../assets/reviewicon.png";

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const [states, setStates] = useState([]);

  const dealer_url = "/djangoapp/get_dealers";

  const filterDealers = async (state) => {
    try {
      const url = state === "All"
        ? dealer_url
        : `/djangoapp/get_dealers/${encodeURIComponent(state)}`;

      const res = await fetch(url);
      const retobj = await res.json();

      if (retobj.status === 200) {
        setDealersList(Array.from(retobj.dealers || []));
      }
    } catch (error) {
      console.error("Error filtering dealers:", error);
    }
  };

  const get_dealers = async () => {
    try {
      const res = await fetch(dealer_url);
      const retobj = await res.json();

      if (retobj.status === 200) {
        const all_dealers = Array.from(retobj.dealers || []);

        console.log("Dealers API response:", all_dealers);

        const uniqueStates = [
          ...new Set(all_dealers.map(dealer => dealer.state))
        ];

        setStates(uniqueStates);
        setDealersList(all_dealers);
      }
    } catch (error) {
      console.error("Error fetching dealers:", error);
    }
  };

  useEffect(() => {
    get_dealers();
  }, []);

  const isLoggedIn = sessionStorage.getItem("username") !== null;

  return (
    <div>
      <Header />

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Dealer Name</th>
            <th>City</th>
            <th>Address</th>
            <th>Zip</th>
            <th>
              <select
                name="state"
                id="state"
                defaultValue=""
                onChange={(e) => filterDealers(e.target.value)}
              >
                <option value="" disabled hidden>State</option>
                <option value="All">All States</option>
                {states.map((state, index) => (
                  <option value={state} key={index}>{state}</option>
                ))}
              </select>
            </th>
            {isLoggedIn && <th>Review Dealer</th>}
          </tr>
        </thead>

        <tbody>
          {dealersList.map((dealer, index) => (
            <tr key={dealer.id || index}>
              <td>{dealer.id}</td>

              <td>
                {dealer.id != null ? (
                  <a href={`/dealer/${dealer.id}/`}>
                    {dealer.full_name}
                  </a>
                ) : (
                  dealer.full_name
                )}
              </td>

              <td>{dealer.city}</td>
              <td>{dealer.address}</td>
              <td>{dealer.zip}</td>
              <td>{dealer.state}</td>

              {isLoggedIn && (
                <td>
                  {dealer.id != null && (
                    <a href={`/postreview/${dealer.id}/`}>
                      <img
                        src={review_icon}
                        className="review_icon"
                        alt="Post Review"
                      />
                    </a>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dealers;
