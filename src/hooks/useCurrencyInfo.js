import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://v6.exchangerate-api.com/v6/aecd1962d8e59c6837685f50/latest/${currency}`)
      .then((res) => res.json())   //Now data convert into json
      .then((res) => {
        setData(res.conversion_rates);
        console.log("Fetched rates:", res.conversion_rates);
      })
      .catch((err) => console.error("Error fetching currency data:", err));
  }, [currency]);

  return data;
}

export default useCurrencyInfo;  //this is the syntax in which we return the function //Ye to hr hook m likhna hai


