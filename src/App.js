import { useState, useEffect } from "react";
import "./App.css";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function App() {
  const [datas, setdatas] = useState([]);

  const getdata = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=a`)
      .then((res) => {
        console.log("Raw data:", res);
        return res.json();
      })
      .then((data) => {
        console.log("Actual data:", data);
        setdatas(data.meals);
      });
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <>
      <div className="body">
        <header>
          <h1 id="hname">RESTAURANT</h1>
        </header>
        <div className="main">
          <h3 id="spl">SPECIAL DISHES </h3>
          <div className="content">
            {datas.map((d) => (
              <Card style={{ width: "18rem" }} className="card">
                <Card.Img variant="top" src={d.strMealThumb} />
                <Card.Body>
                  <Card.Title>{d.strMeal}</Card.Title>
                  <Card.Text>
                    Category : {d.strCategory} <br></br>
                  </Card.Text>
                  <Button variant="light">
                    <Link to={`/more/${d.idMeal}`} className="show">
                      Show more details
                    </Link>
                  </Button>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
