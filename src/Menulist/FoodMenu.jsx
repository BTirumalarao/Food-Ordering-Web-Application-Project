import React from "react";
import './FoodMenu.css';
import { Card, Button } from "react-bootstrap";
import images from "../assets/images/images";
import veg1 from '../assets/veg1.jpg';
import veg2 from '../assets/veg2.jpg';
import veg3 from '../assets/veg3.jpg';
import veg4 from '../assets/veg4.jpg';
import greek from '../assets/greek.jpg';
import saladimg1 from '../assets/salad1.jpg'
import saladimg2 from '../assets/salad2.jpg';
import saladimg3 from '../assets/salad3.jpg';
import rollimg1 from '../assets/roll1.jpg';
import rollimg2 from '../assets/roll2.jpg';
import rollimg3 from '../assets/roll3.jpg';
import rollimg4 from '../assets/roll4.jpg';
import cake1 from '../assets/cake1.jpg';
import cake2 from '../assets/cake2.jpg';
import cake3 from '../assets/cake3.jpg';
import cake4 from '../assets/cake4.jpg';
import desert1 from '../assets/desert1.jpg';
import desert2 from '../assets/desert2.jpg';
import desert3 from '../assets/desert3.jpg';
import desert4 from '../assets/desert4.jpg';
import sandwich1 from '../assets/Sandwich1.jpg';
import sandwich2 from '../assets/sandwich2.jpg';
import sandwich3 from '../assets/sandwich3.jpg';
import sandwich4 from '../assets/sandwich4.jpg';
import pasta1 from '../assets/pasta1.jpg';
import pasta2 from '../assets/pasta2.jpg';
import pasta3 from '../assets/pasta3.jpg';
import pasta4 from '../assets/pasta4.jpg';
import noodle1 from '../assets/noodle1.jpg';
import noodle2 from '../assets/noodle2.jpg';
import noodle3 from '../assets/noodle3.jpg';
import noodle4 from '../assets/noodle4.jpg';


function FoodMenu({ category,addToCart }) {
  console.log("category:",category);
  return (
    <div>
         {/* SALAD CARDS */}
    {category ==="Salad"&&(
       <div className='cards'>
                <div className="card1">
                    <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" className='saladcard1img' src={greek} />
                    <Card.Body>
                    <Card.Title>Greek salad</Card.Title>
                         <p >⭐⭐⭐⭐⭐ (5.0)   </p>
                         <h5>₹ 105</h5>
                         <Button className='btn1' onClick={() => addToCart({ image: greek, name:"Greek salad", price: 105 })}>Add </Button>
                    </Card.Body>
                    </Card>
                </div>
        
              <div className="card2">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard2img' src={saladimg1} />
                <Card.Body>
                <Card.Title>Vegitable salad</Card.Title>
                  <p>⭐⭐⭐⭐☆ (4.0) </p>
                  <h5>₹ 80</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: saladimg1, name:"vegitable salad", price: 80 })}>Add </Button>
                 </Card.Body>
               </Card>
              </div>
        
              <div className="card3" >
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard3img' src={saladimg2} />
                <Card.Body>
                <Card.Title>Boiled groundnut salad</Card.Title>
                  <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 189</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: saladimg2, name:"Boiled groundnut salad", price: 189 })}>Add </Button>
                 </Card.Body>
               </Card>
              </div>
        
              <div className="card4">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard4img' src={saladimg3} />
                <Card.Body>
                <Card.Title>India cucumber salad</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 118</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: saladimg3, name:"India cucumber salad", price:118 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard5img' src={images.saladimg5} />
                <Card.Body>
                <Card.Title>Fruit salad</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 100</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.saladimg5, name:"fruit salad", price:100 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard6img' src={images.saladimg6} />
                <Card.Body>
                <Card.Title>Tomato Onion salad</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 60</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.saladimg6, name:"tomato Onion salad", price:60 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard7img' src={images.saladimg7} />
                <Card.Body>
                <Card.Title>Green salad</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 180</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.saladimg7, name:"green salad", price:180 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='saladcard8img' src={images.saladimg8} />
                <Card.Body>
                <Card.Title>Sprouts salad</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 229</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.saladimg8, name:"sprouts salad", price:229 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 
            </div>

            
    )}

    {/* ROLLS CARD */}

    {category ==="Rolls"&&(
         
         <div className='cards'>
           <div className="card1">
             <Card style={{ width: '18rem' }}>
             <Card.Img variant="top" className='rollcard1img' src={rollimg1} />
             <Card.Body>
             <Card.Title>Roll</Card.Title>
               <p>⭐⭐⭐☆ (3.0)  </p>
               <h5>₹ 134</h5>
               <Button className='btn1' onClick={() => addToCart({image: rollimg1, name:"Roll", price:134 })}>Add </Button>
              </Card.Body>
              </Card>
           </div>
   
           <div className="card2">
             <Card style={{ width: '18rem' }}>
             <Card.Img variant="top" className='rollcard2img' src={rollimg2} />
             <Card.Body>
             <Card.Title>Veg Spring Roll</Card.Title>
               <p>⭐⭐⭐⭐ (4.5) </p>
               <h5>₹ 70</h5>
               <Button className='btn1' onClick={() => addToCart({ image: rollimg2,name:"Veg Spring Roll", price:70 })}>Add </Button>
              </Card.Body>
            </Card>
           </div>
   
           <div className="card3">
             <Card style={{ width: '18rem' }}>
             <Card.Img variant="top" className='rollcard3img' src={rollimg3} />
             <Card.Body>
             <Card.Title>Chicken Roll</Card.Title>
               <p>⭐⭐⭐⭐☆ (4.0) </p>
               <h5>₹ 120</h5>
               <Button className='btn1' onClick={() => addToCart({image: rollimg3, name:"Chicken Roll", price:120 })}>Add </Button>
              </Card.Body>
            </Card>
           </div>
   
           <div className="card4">
             <Card style={{ width: '18rem' }}>
             <Card.Img variant="top" className='rollcard4img' src={rollimg4} />
             <Card.Body>
             <Card.Title>Paneer Roll</Card.Title>
               <p>⭐⭐⭐⭐⭐ (5.0) </p>
               <h5>₹ 100</h5>
               <Button className='btn1' onClick={() => addToCart({ image: rollimg4, name:"Paneer Roll ", price:100 })}>Add </Button>
              </Card.Body>
            </Card>
           </div> 

           <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='rollcard5img' src={images.rollimg5} />
                <Card.Body>
                <Card.Title>Mushroom Roll</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 120</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.rollimg5, name:"mushroom roll", price:120 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='rollcard6img' src={images.rollimg6} />
                <Card.Body>
                <Card.Title>Corn Roll</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 130</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.rollimg6, name:"corn roll", price:130 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='rollcard7img' src={images.rollimg7} />
                <Card.Body>
                <Card.Title>Egg Roll</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 49</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.rollimg7, name:"egg roll", price:49 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='rollcard8img' src={images.rollimg8} />
                <Card.Body>
                <Card.Title>Panner Tikka Roll</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 125</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.rollimg8, name:"panner tikka roll", price:125 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 
         </div>
        
    )}

    {/* DESERTS CARD */}

    {category ==="Deserts" &&(

         <div className='cards'>
         <div className="card1">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='desertcard1img' src={desert1} />
           <Card.Body>
           <Card.Title>Cake</Card.Title>
             <p>⭐⭐⭐⭐⭐ (5.0) </p>
             <h5>₹ 80</h5>
             <Button className='btn1' onClick={() => addToCart({ image: desert1, name:"Cake", price:80 })}>Add </Button>
            </Card.Body>
            </Card>
         </div>
 
         <div className="card2">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='desertcard2img' src={desert2} />
           <Card.Body>
           <Card.Title>Ice Cream</Card.Title>
             <p>⭐⭐⭐⭐☆ (4.0) </p>
             <h5>₹ 50</h5>
             <Button className='btn1' onClick={() => addToCart({ image: desert2, name:"Ice Cream ", price:50 })}>Add </Button>
            </Card.Body>
          </Card>
         </div>
 
         <div className="card3">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='desertcard3img' src={desert3} />
           <Card.Body>
           <Card.Title>Milk Shake </Card.Title>
             <p>⭐⭐⭐⭐⭐ (5.0) </p>
             <h5>₹ 180</h5>
             <Button className='btn1' onClick={() => addToCart({ image: desert3, name:"Milk Shake ", price:180 })}>Add </Button>
            </Card.Body>
          </Card>
         </div>
 
         <div className="card4">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='desertcard4img' src={desert4} />
           <Card.Body>
           <Card.Title>Gulab Jamun</Card.Title>
             <p>⭐⭐⭐⭐☆ (4.0) </p>
             <h5>₹ 100</h5>
             <Button className='btn1' onClick={() => addToCart({ image: desert4, name:"Gulab Jamun", price:100 })}>Add </Button>
            </Card.Body>
          </Card>
         </div> 

         <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='desertcard5img' src={images.desert5} />
                <Card.Body>
                <Card.Title>Rasgulla</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 120</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.desert5, name:"rasgulla", price:120 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='desertcard6img' src={images.desert6} />
                <Card.Body>
                <Card.Title>Shrikhand</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 200</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.desert6, name:"shrikhand", price:200 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='desertcard7img' src={images.desert7} />
                <Card.Body>
                <Card.Title>Carrot Halwa</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 150</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.desert7, name:"carrot halwa", price:150 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='desertcard8img' src={images.desert8} />
                <Card.Body>
                <Card.Title>Kheer Desert</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 120</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.desert8, name:"kheer desert", price:120 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 
       </div>

    )}

    {/* SANDWICHCARD */}

    {category ==="Sandwich" &&(

         <div className='cards'>
         <div className="card1">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='sandwichcard1img' src={sandwich1} />
           <Card.Body>
           <Card.Title>Chicken Sandwich</Card.Title>
             <p>⭐⭐⭐⭐☆ (4.0)  </p>
             <h5>₹ 150</h5>
             <Button className='btn1' onClick={() => addToCart({ image: sandwich1, name:"Chicken Sandwich", price:150 })}>Add </Button>
            </Card.Body>
            </Card>
         </div>
 
         <div className="card2">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='sandwichcard2img' src={sandwich2} />
           <Card.Body>
           <Card.Title>Veg Sandwich</Card.Title>
             <p>⭐⭐⭐⭐⭐ (5.0) </p>
             <h5>₹ 90</h5>
             <Button className='btn1' onClick={() => addToCart({ image: sandwich2, name:"Veg Sandwich", price:90 })}>Add </Button>
            </Card.Body>
          </Card>
         </div>
 
         <div className="card3">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='sandwichcard3img' src={sandwich3} />
           <Card.Body>
           <Card.Title>Panner Sandwich</Card.Title>
             <p>⭐⭐⭐☆ (3.0) </p>
             <h5>₹ 100</h5>
             <Button className='btn1' onClick={() => addToCart({ image: sandwich3, name:"Panner Sandwich", price:100 })}>Add </Button>
            </Card.Body>
          </Card>
         </div>
 
         <div className="card4">
           <Card style={{ width: '18rem' }}>
           <Card.Img variant="top" className='sandwichcard4img' src={sandwich4} />
           <Card.Body>
           <Card.Title>Panner Tikka Sandwich</Card.Title>
             <p>⭐⭐⭐⭐ (4.5) </p>
             <h5>₹ 130</h5>
             <Button className='btn1' onClick={() => addToCart({ image: sandwich4, name:"Panner Tikka Sandwich", price:130 })}>Add </Button>
            </Card.Body>
          </Card>
         </div> 

         <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='sandwichcard5img' src={images.sandwich5} />
                <Card.Body>
                <Card.Title>Mushroom Sandwich</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 160</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.sandwich5, name:" mushroom sandwich ", price:160 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='sandwichcard6img' src={images.sandwich6} />
                <Card.Body>
                <Card.Title>Spinach Sandwich</Card.Title>
                <p>⭐⭐⭐⭐☆ (4.0) </p>
                  <h5>₹ 130</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.sandwich6, name:"spinach sandwich", price:130 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='sandwichcard7img' src={images.sandwich7} />
                <Card.Body>
                <Card.Title>Grilled Sandwich</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 180</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.sandwich7, name:"grilled sandwich", price:180 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='sandwichcard8img' src={images.sandwich8} />
                <Card.Body>
                <Card.Title>Corn Cheese</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 160</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.sandwich8, name:"corn cheese", price:160 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 
       </div>

    )}

    {/* CAKECARD */}

    {category ==="Cake" &&(
        <div className='cards'>
        <div className="card1">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='cakecard1img' src={cake1} />
          <Card.Body>
          <Card.Title>Chocolate Cake</Card.Title>
            <p>⭐⭐⭐☆ (3.0) </p>
            <h5>₹ 120</h5>
            <Button className='btn1' onClick={() => addToCart({ image: cake1, name:"Chocolate Cake", price:120 })}>Add </Button>
           </Card.Body>
           </Card>
        </div>

        <div className="card2">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='cakecard2img' src={cake2} />
          <Card.Body>
          <Card.Title>Dry Cake</Card.Title>
            <p>⭐⭐⭐⭐ (4.5)  </p>
            <h5>₹ 50</h5>
            <Button className='btn1' onClick={() => addToCart({ image: cake2, name:"Dry Cake", price:50 })}>Add </Button>
           </Card.Body>
         </Card>
        </div>

        <div className="card3">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='cakecard3img' src={cake3} />
          <Card.Body>
          <Card.Title>Eggless Cake</Card.Title>
            <p>⭐⭐⭐⭐☆ (4.0) </p>     
            <h5>₹ 80</h5>
            <Button className='btn1' onClick={() => addToCart({ image: cake3, name:"Eggless Cake", price:80 })}>Add </Button>
           </Card.Body>
         </Card>
        </div>

        <div className="card4">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='cakecard4img' src={cake4} />
          <Card.Body>
          <Card.Title>Carrot Cake</Card.Title>
            <p>⭐⭐⭐☆ (3.0) </p>
            <h5>₹ 180</h5>
            <Button className='btn1' onClick={() => addToCart({ image: cake4, name:"Carrot Cake", price:180 })}>Add </Button>
           </Card.Body>
         </Card>
        </div> 

        <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='cakecard5img' src={images.cake5} />
                <Card.Body>
                <Card.Title>Vanilla Cake</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 150</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.cake5, name:" vanilla cake ", price:150 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='cakecard6img' src={images.cake6} />
                <Card.Body>
                <Card.Title>Red Velvet Cake</Card.Title>
                <p>⭐⭐⭐⭐☆ (4.0) </p>
                  <h5>₹ 200</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.cake6, name:"red velvet cake", price:200 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='cakecard7img' src={images.cake7} />
                <Card.Body>
                <Card.Title>Black Forest Cake</Card.Title>
                  <p>⭐⭐⭐☆ (3.0) </p>
                  <h5>₹ 180</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.cake7, name:"black forest cake", price:180 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='cakecard8img' src={images.cake8} />
                <Card.Body>
                <Card.Title>Strawberry Cake</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 180</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.cake8, name:"strawberry cake", price:180 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div>
      </div>
        
    )}

    {/* VEGCARDS */}

    {category ==="Veg" &&(
        <div className='cards'>
        <div className="card1">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='vegcard1img' src={veg1} />
          <Card.Body>
          <Card.Title>Veg Meals</Card.Title>
            <p>⭐⭐⭐⭐⭐ (5.0)  </p>
            <h5>₹ 150</h5>
            <Button className='btn1' onClick={() => addToCart({ image: veg1, name:"Veg Meals", price:150 })}>Add </Button>
           </Card.Body>
           </Card>
        </div>

        <div className="card2">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='vegcard2img' src={veg2} />
          <Card.Body>
          <Card.Title>Veg Fried Rice</Card.Title>
            <p>⭐⭐⭐⭐☆ (4.0)  </p> 
            <h5>₹ 90</h5>
            <Button className='btn1' onClick={() => addToCart({image: veg2, name:"Veg Fried Rice", price:90 })}>Add </Button>
           </Card.Body>
         </Card>
        </div>

        <div className="card3">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='vegcard3img' src={veg3} />
          <Card.Body>
          <Card.Title>Veg Biryani</Card.Title>
            <p>⭐⭐⭐⭐ (4.5) </p>
            <h5>₹ 170</h5>
            <Button className='btn1' onClick={() => addToCart({ image: veg3, name:"Veg Biryani", price:170 })}>Add </Button>
           </Card.Body>
         </Card>
        </div>

        <div className="card4">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='vegcard4img' src={veg4} />
          <Card.Body>
          <Card.Title>Palak Panner</Card.Title>
            <p>⭐⭐⭐⭐ (4.5) </p>
            <h5>₹ 250</h5>
            <Button className='btn1' onClick={() => addToCart({ image: veg4, name:"Palak Panner", price:250 })}>Add </Button>
           </Card.Body>
         </Card>
        </div> 

        <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='vegcard5img' src={images.veg5} />
                <Card.Body>
                <Card.Title>Veg Puloo</Card.Title>
                <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 130</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.veg5, name:" veg puloo ", price:130 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='vegcard6img' src={images.veg6} />
                <Card.Body>
                <Card.Title>Chole Masala</Card.Title>
                <p>⭐⭐⭐⭐☆ (4.0) </p>
                  <h5>₹ 150</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.veg6, name:"chole masala", price:150 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='vegcard7img' src={images.veg7} />
                <Card.Body>
                <Card.Title>Panner Cury</Card.Title>
                <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 200</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.veg7, name:"panner cury", price:200 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='vegcard8img' src={images.veg8} />
                <Card.Body>
                <Card.Title>Aloo Gobi</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 150</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.veg8, name:"aloo gobi", price:150 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div>
      </div>
        
    )}

    {/* PASTACARD */}

    {category ==="Pasta" &&(

        <div className='cards'>
        <div className="card1">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='pastacard1img' src={pasta1} />
          <Card.Body>
          <Card.Title>Capsicum Pasta</Card.Title>
            <p>⭐⭐⭐⭐☆ (4.0) </p>
            <h5> ₹ 220</h5>
            <Button className='btn1' onClick={() => addToCart({ image: pasta1, name:"Capsicum Pasta", price:220 })}>Add </Button>
           </Card.Body>
           </Card>
        </div>

        <div className="card2">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='pastacard2img' src={pasta2} />
          <Card.Body>
          <Card.Title>Cheese  Pasta</Card.Title>
            <p>⭐⭐⭐⭐ (4.5) </p>
            <h5>₹ 270</h5>
            <Button className='btn1' onClick={() => addToCart({ image: pasta2, name:"Cheese Pasta", price:270 })}>Add </Button>
           </Card.Body>
         </Card>
        </div>

        <div className="card3">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='pastacard3img' src={pasta3} />
          <Card.Body>
          <Card.Title>Chicken Pasta</Card.Title>
            <p>⭐⭐⭐⭐⭐ (5.0) </p>
            <h5>₹ 350</h5>
            <Button className='btn1' onClick={() => addToCart({ image: pasta3, name:"Chicken Pasta", price:350 })}>Add </Button>
           </Card.Body>
         </Card>
        </div>

        <div className="card4">
          <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" className='pastacard4img' src={pasta4} />
          <Card.Body>
          <Card.Title>Cream Pasta</Card.Title>
            <p> ⭐⭐⭐☆ (3.0) </p>
            <h5>₹ 280</h5>
            <Button className='btn1' onClick={() => addToCart({ image: pasta4, name:"Cream Pasta", price:280 })}>Add </Button>
           </Card.Body>
         </Card>
        </div> 

        <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='pastacard5img' src={images.pasta5} />
                <Card.Body>
                <Card.Title>White Sauce Pasta</Card.Title>
                <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 160</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.pasta5, name:" white sauce pasta ", price:160 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='pastacard6img' src={images.pasta6} />
                <Card.Body>
                <Card.Title>Veg Pasta</Card.Title>
                <p>⭐⭐⭐⭐☆ (4.0) </p>
                  <h5>₹ 180</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.pasta6, name:"veg pasta", price:180 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='pastacard7img' src={images.pasta7} />
                <Card.Body>
                <Card.Title>Mushroom Pasta</Card.Title>
                <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 200</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.pasta7, name:"mushroom pasta", price:200 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='pastacard8img' src={images.pasta8} />
                <Card.Body>
                <Card.Title>Spinach Pasta</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 250</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.pasta8, name:"spinach pasta", price:250 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div>
      </div>
        
    )}

    {/* NOODLESCARD */}

    {category ==="Noodles" &&(
          <div className='cards'>
          <div className="card1">
            <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" className='noodlecard1img' src={noodle1} />
            <Card.Body>
            <Card.Title>Chicken Noodles</Card.Title>
              <p>⭐⭐⭐⭐⭐ (5.0) </p>
              <h5>₹ 130</h5>
              <Button className='btn1' onClick={() => addToCart({ image: noodle1, name:"Chicken Noodles", price:130 })}>Add </Button>
             </Card.Body>
             </Card>
          </div>
  
          <div className="card2">
            <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" className='noodlecard2img' src={noodle2} />
            <Card.Body>
            <Card.Title>Veg Noodles</Card.Title>
              <p>⭐⭐⭐⭐☆ (4.0)  </p>  
              <h5>₹ 70</h5>
              <Button className='btn1' onClick={() => addToCart({ image: noodle2, name:"Veg Noodles", price:70 })}>Add </Button>
             </Card.Body>
           </Card>
          </div>
  
          <div className="card3">
            <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" className='noodlecard3img' src={noodle3} />
            <Card.Body>
            <Card.Title>Eag Noodles</Card.Title>
              <p>⭐⭐⭐⭐ (4.5) </p>
              <h5>₹ 100</h5>
              <Button className='btn1' onClick={() => addToCart({ image: noodle3, name:"Eag Noodles", price:100 })}>Add </Button>
             </Card.Body>
           </Card>
          </div>
  
          <div className="card4">
            <Card style={{ width: '18rem' }}>
            <Card.Img variant="top" className='noodlecard4img' src={noodle4} />
            <Card.Body>
            <Card.Title>Hakka Noodles</Card.Title>
              <p>⭐⭐⭐☆ (3.0) </p>
              <h5>₹ 180</h5>
              <Button className='btn1' onClick={() => addToCart({ image: noodle4, name:"Hakka Noodles", price:180 })}>Add </Button>
             </Card.Body>
           </Card>
          </div> 

          <div className="card5">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='noodlecard5img' src={images.noodle5} />
                <Card.Body>
                <Card.Title>Garlic Noodles</Card.Title>
                <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 150</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.noodle5, name:" galic noodles ", price:150 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card6">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='noodlecard6img' src={images.noodle6} />
                <Card.Body>
                <Card.Title>Panner Noodles</Card.Title>
                <p>⭐⭐⭐⭐☆ (4.0) </p>
                  <h5>₹ 200</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.noodle6, name:"Panner noodles", price:200 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card7">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='noodlecard7img' src={images.noodle7} />
                <Card.Body>
                <Card.Title>Singapore Noodles</Card.Title>
                <p>⭐⭐⭐⭐ (4.5) </p>
                  <h5>₹ 220</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.noodle7, name:"singapore noodles", price:220 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div> 

              <div className="card8">
                <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" className='noodlecard8img' src={images.noodle8} />
                <Card.Body>
                <Card.Title>Thai Noodles</Card.Title>
                <p>⭐⭐⭐⭐⭐ (5.0) </p>
                  <h5>₹ 180</h5>
                  <Button className='btn1' onClick={() => addToCart({ image: images.noodle8, name:"thai noodles", price:180 })}>Add </Button>
                 </Card.Body>
               </Card> 
              </div>
        </div>
        
    )}

    </div>
  )
}

export default FoodMenu

