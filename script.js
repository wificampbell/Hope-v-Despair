/* VARIABLES */

let startButton; 
let readyButton;
let nreadyButton;
let fontRegular;
let fontMedium;
let fontItalic;
let name; 
let backgroundImg;
let forest; 
let option1;
let option2;
let exitT; 

let blank = 0; 
let Tpass = 0; 
let Next;
let Back;

let screen = 0;
let go = 0;
let lives = 5; 

let scarySong;
let forestSong;
let titleSong; 

//minigame1
let catcher
let fallingObject;
let fallingObject2;
let beginButton; 
let scoreMG1 = 0;

//minigame2

let scoreMG2 = 0;
let target; 
let counter; 



/* PRELOAD LOADS FILES */

function preload() 
{
  //Graphics & Fonts
  
  fontRegular = loadFont("assets/platform_eight.otf");
  backgroundImg = loadImage("assets/output-5.jpg");
  minigame2BG = loadImage("assets/minigame2BG3.jpg");
  //backgroundImg = loadImage("assets/title1.jpg");
  fontMedium = loadFont("assets/VT323-Regular.ttf");
  forest = loadImage("assets/forest.jpg");
  fontItalic = loadFont("assets/Kanit-LightItalic.ttf");
  book = loadImage("assets/book.jpg");
  minigame1BG = loadImage("assets/minigame1.jpg");
  plank = loadImage("assets/plank.jpg");
  Camera = loadImage("assets/camera.jpg");
  hearts = loadImage("assets/hearts.jpg");
  clock = loadImage("assets/clock.jpg");
  pocketW = loadImage("assets/pocketwatch.jpg");
  tutImage = loadImage("assets/tutorial2.jpg");
  teasing = loadImage("assets/teasing.jpg");
  //catcherMG1 = loadImage("assets/catcherPIC.jpg");

  //characters 
  
  Ahirumono = loadImage("assets/Ahirumono.jpg");
      AhirumonoTalks = loadImage("assets/Ahirumono_talks.jpg");
      FalAG = loadImage("assets/fallingAhirumono.jpg");
      FalAB = loadImage("assets/fallingAhirumono2.jpg");
  Little_Fuyuno = loadImage("assets/fuyuno.jpg");
  Kyo = loadImage("assets/Kyo.jpg");
  takumi = loadImage("assets/takumi.jpg");
  manzo = loadImage("assets/manzo.jpg");
  kaori = loadImage("assets/kaori.jpg");
  pearl = loadImage("assets/pearl.jpg");
  naomi = loadImage("assets/naomi.jpg");
  aisha = loadImage("assets/aisha.jpg");
  Miu = loadImage("assets/miu.jpg");
  Riko = loadImage("assets/riko.jpg");

  //Songs
  titleSong = loadSound("assets/Scary_Horror_Music.mp3"); 
  forestSong = loadSound("assets/Forest.mp3");
  scarySong = loadSound("assets/MANIACALLAUGH.mp3");
  
}

/* SETUP RUNS ONCE */ 
function setup() 
{
  createCanvas(1424, 710);
  textAlign(CENTER);
  textSize(50); 
  textFont(fontRegular);
  noStroke();
  rectMode(CENTER)

  
  startButton = new Sprite(width/2,height/2 + 80);
  readyButton = new Sprite(-100, -100); 
  nreadyButton = new Sprite(-100, -100); 
  option1 = new Sprite(-1210, -400);
  option2 = new Sprite(-1210, -480);
  exitT = new Sprite(-1210, -480);
  Next = new Sprite(-1210, -480);
  Back = new Sprite(-1210, -480);


//mg1

  beginButton = new Sprite(-width/2,-height/2); 
  
  //Create catcher 
  catcher = new Sprite(-700,6-50,250,20,"k");
  catcher.color = color(224,155,118);
  
  //Create falling object
  fallingObject = new Sprite(-700,-100, 40);
  fallingObject.vel.y = 0;
  fallingObject.rotationLock = "true"; 

  fallingObject2 = new Sprite(-700,-100, 40);
  fallingObject2.vel.y = 0;
  fallingObject2.rotationLock = "true"; 


//mg2
  
  target = new Sprite(-100,-100);
  target.color = color('purple');
  target.rotationLock = "true"; 
  target.vel.y = 0; 
  target.vel.x = 0; 

  moveQ(); 
    setInterval(moveQ, 800);
  
}

/* DRAW LOOP REPEATS */
function draw() 
{


  /*if ( screen != 10)
    {
      mousePressed(); //delete later
    }*/
   

  
  /*fill(255, 60, 100);
  textSize(20)
  text("(" + mouseX + ", " + mouseY + ")", mouseX, mouseY);*/
  

  designHome();

  
  noFill(); 
  startButton.w = 300;
  startButton.h = 60;
  startButton.collider = "k"; 
  startButton.color = ('white');
  startButton.text = "Be The Hope";

  Next.w = 100;
  Next.h = 60;
  Next.collider = "k"; 
  Next.color = ('white');
  Next.text = "Next";

  Back.w = 100;
  Back.h = 60;
  Back.collider = "k"; 
  Back.color = ('white');
  Back.text = "Back";

  readyButton.h = 50;
  readyButton.collider = "k"; 
  readyButton.color = ("white");


  nreadyButton.w = 200;
  nreadyButton.h = 50;
  nreadyButton.collider = "k"; 
  nreadyButton.color = ("white");
  nreadyButton.text = "Not Ready";

  //option1.w = 350;
  option1.h = 45;
  option1.collider = "k"; 
  option1.color = ("white");

  //option2.w = 350;
  option2.h = 45;
  option2.collider = "k"; 
  option2.color = ("white");

  exitT.w = 100;
  exitT.h = 50;
  exitT.collider = "k"; 
  exitT.color = ("white");
  exitT.text = "EXIT"; 

  //music(); 

//mg

  beginButton.w = 230;
  beginButton.h = 50;
  beginButton.collider = "k"; 
  beginButton.color = 'white';
  beginButton.text = "Start Game";
  
  Game1();
  Game2();
  
 if( ( beginButton.mouse.presses() ) && (go == 44) )
  {
    background(minigame1BG); 
    beginButton.pos = {x:-100,y:-100};
    catcher.pos = {x:700,y:650};
    fallingObject.pos = {x:700, y:1};
    fallingObject.vel.y = 10;
    fallingObject2.pos = {x:1200, y:0};
    fallingObject2.vel.y = 10;
    screen = 4;
  }

 if( ( beginButton.mouse.presses() ) && (screen == 6) && (go == 0) )
  {
    go = 1;
    Game2(); 
    keyPressed(); 
  }

  
  // start button pressed = next screen
  if (startButton.mouse.presses())
  {
    showScreen1(); 
    screen = 1;
  }

  if (nreadyButton.mouse.presses())
  {
    go = 100; 
    blank = 0;
    nreadyButton.pos = {x:-100, y:-100};
    readyButton.pos = {x:-100, y:-100};
    designHome(); 
  }

  if ((readyButton.mouse.presses()) && (screen  == 1))
  {
    screen2(); 
    screen = 2;
  }

  if ((readyButton.mouse.presses()) && (screen  == 4) && (scoreMG1 < 0))
  {   
    failed(); 
  }

  if ( (readyButton.mouse.presses() ) && (screen == 5) && (go == 4) )
  {
    lives = 5;
    screen2(); 
    //go = 0;
    //keyPressed(); 
  }
    
  else if ((readyButton.mouse.presses()) && (screen  == 4))
  {
      go = 45;
      screen = 2;
      readyButton.pos = {x:-1210, y:-400};
      target.pos = {x:-1210, y:-400};  
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("MIU AOI!", 30, height/2 + 222);
  }


//tutorial 

  if ( (screen == 3) && (Next.mouse.presses()) && (Tpass == 0) )
  {
    Tpass = 1;
    tutorial();
  }
  else if ( (screen == 3) && (Next.mouse.presses()) && (Tpass == 1) )
  {
    Tpass = 2;
    tutorial();
  }
  else if ( (screen == 3) && (Next.mouse.presses()) && (Tpass == 2) )
  {
    Tpass = 3;
    tutorial();
  }
  else if ( (screen == 3) && (Back.mouse.presses()) && (Tpass == 1) )
  {
    Tpass = 0;
    tutorial();
  }
  else if ( (screen == 3) && (Back.mouse.presses()) && (Tpass == 2) )
  {
    Tpass = 1;
    tutorial();
  }
  else if ( (screen == 3) && (Back.mouse.presses()) && (Tpass == 3) )
  {
    Tpass = 2;
    tutorial();
  }
  
  if ((option1.mouse.presses()) && (screen == 2) && (go == 12))
  {
    tutorial(); 
    screen = 3;
  }  

 if ((option2.mouse.presses()) && (screen == 2) && ( (go == 82) || (go == 300) ) && (lives > 0))
 {
   go = 83; 
   keyPressed(); 
 }
   
else if (  (option1.mouse.presses()) && (screen == 2) && ( (go == 82) || (go == 300) )   )
 {
   go = 200; 
   keyPressed(); 
 }

  //mg2

  if (target.mouse.presses())
  {
    if (counter == 1)
    {
      scoreMG2++;
    }
    else if (counter == 0)
    {
      scoreMG2--; 
    }
    else 
    {
      scoreMG2 == scoreMG2; 
    }
  }

  if ((readyButton.mouse.presses()) && (screen  == 6) && (scoreMG2 > 0))
  {
    screen = 7;
    go = 0; 
    //keyPressed(); 
  }

  else if ((readyButton.mouse.presses()) && (screen  == 6) && (scoreMG2 < 0))
  {   
    failed(); 
  }

  //mg2 - end



//minigame3


else if (  (option1.mouse.presses()) && (screen == 8) && (go == 3) )
 {
      /*option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';*/
   
      background("black");
      textBox(); 
      textSize(40); 
      go = 3;
      lives--; 
      liveCount(); 
   keyPressed();
 }


else if (  (option2.mouse.presses()) && (screen == 8) && (go == 3) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 4;
      keyPressed(); 
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 4) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 4;
      lives--; 
      liveCount();  
     keyPressed();
 }


else if (  (option1.mouse.presses()) && (screen == 8) && (go == 4) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 5;
      keyPressed(); 
 }


else if (  (option1.mouse.presses()) && (screen == 8) && (go == 5) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 5;
      lives--; 
      liveCount(); 
     keyPressed();
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 5) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 6;
      keyPressed(); 
 }

else if (  (option1.mouse.presses()) && (screen == 8) && (go == 6) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 6;
      lives--; 
      liveCount(); 
     keyPressed();
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 6) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 7;
      keyPressed(); 
 }


else if (  (option1.mouse.presses()) && (screen == 8) && (go == 7) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 7;
      lives--; 
      liveCount(); 
     keyPressed();
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 7) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 8;
      keyPressed(); 
 }

else if (  (option1.mouse.presses()) && (screen == 8) && (go == 8) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 8;
      lives--; 
      liveCount(); 
     keyPressed();
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 8) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 9;
      keyPressed(); 
 }

else if (  (option1.mouse.presses()) && (screen == 8) && (go == 9) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 9;
      lives--; 
      liveCount(); 
     keyPressed();
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 9) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      go = 10;
      keyPressed(); 
 }


else if (  (option1.mouse.presses()) && (screen == 8) && (go == 10) )
 {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      go = 10;
      lives--; 
      liveCount(); 
     keyPressed();
 }

else if (  (option2.mouse.presses()) && (screen == 8) && (go == 10) )
 {
      name = 'Ahirumono';
      background("black");
      lives++; 
      liveCount(); 
      screen = 9;
      go = 0;
      keyPressed(); 
 }
  
  if ( ( option1.mouse.presses() || option2.mouse.presses() ) && (screen == 8) && (lives == 0) )
 {
  failed2();
 }


//end mg3


//2nd 2C

if ((option1.mouse.presses()) && (screen == 9) && ( (go == 46) || (go == 300) ) && (lives > 0))
 {
   go = 47; 
   keyPressed(); 
 }

else if ( (option2.mouse.presses()) && (screen == 9) && ( (go == 46) || (go == 300) )   )
 {
   go = 200; 
   keyPressed(); 
 }

//end 2nd 2c



//last 2c with 

if ( ( (option1.mouse.presses())  ||  (option2.mouse.presses())  )   && (screen == 10) && (go == 15) )
 {
   go = 16; 
   keyPressed(); 
 }
if ( ( (option1.mouse.presses())  ||  (option2.mouse.presses())  )   && (screen == 10) && (go == 16) )
 {
   go = 17; 
   //keyPressed(); 
 }

  
  
//end of last 2c

  
  
  if (exitT.mouse.presses())
  {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      Next.pos = {x:-1210, y:-480};
      Back.pos = {x:-1210, y:-480};
      exitT.pos = {x:-300, y:-300};
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("WELL THEN! Let's get this show started!", 30, height/2 + 222);
      go = 13;
      screen = 2;
  }

  if ((option2.mouse.presses()) && (screen == 2) && (go == 12))
  { 
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-480};
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("WELL THEN! Let's get this show started!", 30, height/2 + 222);
      go = 13;
    
  }
  
  //background(backgroundImg); 
  
  
}

/* FUNCTIONS */

function designHome()
{ 
  if (blank == 0)
  {    
      textAlign(CENTER);
      textSize(50); 
      textFont(fontRegular);
      noStroke();
      rectMode(CENTER)
    
    screen = 0; 
    textSize(50);
    textFont(fontRegular);
    background(backgroundImg);
    startButton.pos = {x:width/2,y:height/2 + 80};
    fill("white"); 
    rect(width/2, height/2+83, 320, 70, 20);
    textSize(160);
    fill('black');
    text("Hope v. Despair", width / 2+10, height / 2 - 35);
    fill(107,142,35);
    textSize(160);
    text("Hope v. Despair", width / 2, height / 2 - 40);
    textSize(40);
    fill('black');
    text("by : Ashley and Ashlee", width/2+290, height/2+28);
    fill(107,142,35);
    text("by : Ashley and Ashlee", width/2+286, height/2+25);
    textSize(50);  
  }
}

//first gameplay screen
function showScreen1()
{
  blank = 1;
  startButton.pos = {x:-100, y:-100};
  background("black");
  textAlign(CENTER);
  textFont(fontItalic);
  textSize(25); 
  fill(107,142,35);
  text("press 'space' to continue", width/2, height/2)
  
  if ((go == 0) || (go == 100))
  {
    textFont(fontItalic);
    textSize(40); 
    fill('white'); 
    text("In a room full of despair and darkness, you are the only hope. \n", width/2, height/2-140); 
    
  }
  if (go == 0)
  {
    keyPressed(); 
  }
  else if (go == 100)
  {
    screen = 1;
    background("black");
    textSize(40); 
    fill('white'); 
    text("In a room full of despair and darkness, you are the only hope. \nKaori, age 19, has just been accused of murdering one of your...'housemates'. \nThough this is painful for you, your job is to determine if \nKaori is really the murderer. \nReady?", width/2, height/2-140); 
    
    textFont(fontRegular);
    fill('white'); 
    rect(width/2-300, height/2+170, 220, 70, 20);
    readyButton.pos = {x:width/2-300, y:height/2+165};
    readyButton.text = "Ready";
    readyButton.w = 200;
    
    fill('white');  
    rect(width/2+300, height/2+170, 220, 70, 20);
    nreadyButton.pos = {x:width/2+300, y:height/2+165};
  }
}

function screen2()
{  Tpass = 0;
  screen = 2;
  scoreMG1 = 0; //CHANGE BACK TO 0
  name = 'Ahirumono';
  textFont(fontMedium);
  textAlign(LEFT); 
  go = 0; 
  nreadyButton.pos = {x:-100, y:-100};
  readyButton.pos = {x:-100, y:-100};
  background(forest);
  textBox();
  fill("white"); 
  text("Hello my fellow students!", 30, height/2 + 222)
}

function tutorial()
{ 
  option2.pos = {x:-300, y:-300};
  option1.pos = {x:-300, y:-300};
  background(tutImage);
  fill("white"); 
  rect(width/2, 20, 150, 60, 20, 20, 20, 20);
  exitT.x = width/2; 
  exitT.y = 20; 
  exitT.text = 'EXIT';
  exitT.w = 60;
  textFont(fontMedium); 
  startButton.pos = {x:-100, y:-100}; 

  if (Tpass == 0)
  {
    fill(79, 121, 66); 
    rect(width/2-100,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2-100,height/2,350,500,20,20,20,20); 
    
    fill(79, 121, 66); 
    rect(width/2-50,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2-50,height/2,350,500,20,20,20,20); 
  
    fill(79, 121, 66); 
    rect(width/2,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2,height/2,350,500,20,20,20,20); 
  
    fill(79, 121, 66);  
    rect(width/2+50,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2+50,height/2,350,500,20,20,20,20); 
  
    textSize(90);
    fill("black"); 
    text("Overall", width/2-80, 170);
    textSize(30);
    textAlign(LEFT); 
    fill("black");
    text("You and others were trapped \nin a house in the forest. \nYou all have to solve cases \nin order to survive. In \nthis case, Takumi, one of \nthe other people you are \ntrapped with, died. Everyone \nelse has to find the \nmurderer, or else. Play \nminigames and answer \nquestions to survive.", width/2-115, 210)

  fill("white"); 
  rect(1060, 590, 150, 60, 20, 20, 20, 20);
  Next.pos = {x:1060, y:590}; 
  Back.pos = {x:-390, y:-590};
    
  }

  else if (Tpass == 1)
  {
    fill(79, 121, 66); 
    rect(width/2-50,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2-50,height/2,350,500,20,20,20,20); 
  
    fill(79, 121, 66); 
    rect(width/2,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2,height/2,350,500,20,20,20,20); 
  
    fill(79, 121, 66); 
    rect(width/2+50,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2+50,height/2,350,500,20,20,20,20); 
  
    textSize(90);
    fill("black"); 
    text("Controls", width/2-90, 170);
    textSize(30);
    textAlign(LEFT); 
    fill("black");
    text("Press the screen or the \nspace bar to progress \nthrough the story. \nUse the left and right \narrows keys to play Minigame \n#1 \nWhen 2 options pop up on the \nright hand side of the \nscreen, click your choice.", width/2-115, 210)

  fill("white"); 
  rect(1060, 590, 150, 60, 20, 20, 20, 20);
  Next.pos = {x:1060, y:590}; 
  fill("white"); 
  rect(350, 590, 150, 60, 20, 20, 20, 20);
  Back.pos = {x:350, y:590}; 
    
  }

  else if (Tpass == 2)
  {
    fill(79, 121, 66); 
    rect(width/2-50,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2-50,height/2,350,500,20,20,20,20); 
  
    fill(79, 121, 66); 
    rect(width/2,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91);  
    rect(width/2,height/2,350,500,20,20,20,20); 
  
    textSize(90);
    fill("black"); 
    text("Lives", width/2-80, 170);
    textSize(30);
    textAlign(LEFT); 
    fill("black");
    text("You have 5 lives in this \ngame. For each pick-a-choice \nyou get wrong, you lose a \nlife. If you loose a \nminigame, however, you lose \nall 5 lives. Losing all 5 \nlives leads to the end for \nKaori, so stay alive...\nfor his sake.", width/2-164, 210)

  fill("white"); 
  rect(1020, 590, 150, 60, 20, 20, 20, 20);
  Next.pos = {x:1020, y:590}; 
  fill("white"); 
  rect(350, 590, 150, 60, 20, 20, 20, 20);
  Back.pos = {x:350, y:590}; 
  }

  else if (Tpass == 3)
  {
  
    fill(79, 121, 66); 
    rect(width/2,height/2,400,550,20,20,20,20); 
  
    fill(138, 154, 91); 
    rect(width/2,height/2,350,500,20,20,20,20); 
  
    textSize(90);
    fill("black"); 
    text("Minigames", width/2-160, 170);
    textSize(30);
    textAlign(LEFT); 
    fill("black");
    text("This game contains minigames \nthat can either harm or help \nyou. If you win the \nminigame, you progress \nthrough the story and gain a \nheart. However, if you lose \na minigame, it's the end for \nyou.\n   good side  evil side", width/2-164, 220)

  image(FalAG, 720, 520, 90,90); 
  image(FalAB, 590, 520, 90,90); 
  fill("white"); 
  rect(390, 590, 150, 60, 20, 20, 20, 20);
  Back.pos = {x:390, y:590};
  Next.pos = {x:-1020, y:-590}; 
    
  }

  keyPressed(); 

}

  function keyPressed() 
  {    

//ready or not screen
    
    if ((key === ' ') && (screen == 1) && (go == 0)) 
    { 
      background("black");
      textSize(40); 
      textFont(fontItalic);
      textSize(25); 
      fill(107,142,35);
      text("or click to continue", width/2, height/2)
      textSize(40); 
      fill('white'); 
      text("In a room full of despair and darkness, you are the only hope. \nKaori, age 19, has just been accused of murdering one of your...'housemates'. ", width/2, height/2-140); 
      go = 1;
    } 
   
  else if ((key === ' ') && (screen == 1) && (go == 1))
    {
      background("black");
      textSize(40); 
      fill('white'); 
      text("In a room full of despair and darkness, you are the only hope. \nKaori, age 19, has just been accused of murdering one of your...'housemates'. \nThough this is painful for you, your job is to determine if \nKaori is really the murderer. \n", width/2, height/2-140); 
      go = 2;
    }

  else if ((key === ' ') && (screen == 1) && (go == 2))
  {
    textFont(fontItalic); 
    background("black");
    textSize(40); 
    fill('white'); 
    text("In a room full of despair and darkness, you are the only hope. \nKaori, age 19, has just been accused of murdering one of your...'housemates'. \nThough this is painful for you, your job is to determine if \nKaori is really the murderer. \nReady?", width/2, height/2-140); 

    textFont(fontRegular); 
    fill('white'); 
    rect(width/2-300, height/2+170, 220, 70, 20);
    readyButton.pos = {x:width/2-300, y:height/2+165}; 
    readyButton.text = "Ready";
    readyButton.w = 200;

    fill('white'); 
    rect(width/2+300, height/2+170, 220, 70, 20);
    nreadyButton.pos = {x:width/2+300, y:height/2+165};
  }

//1st click of scene 2 (first dialogue is in another location, just searched hello my fellow students)
    
  else if ((key === ' ') && (screen == 2) && (go == 0))
  {
    name = 'Ahirumono'
    background(forest);
    textFont(fontMedium);
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Hello my fellow students! I hope you're ready for today's exciting trial! Man, just \nthe thought of today's trial makes me want to jump for joy. Or is it with joy? ", 30, height/2 + 222);
    go = 1;
  } 

 else if ((key === ' ') && (screen == 2) && (go == 1))
 {
    name = 'Ahirumono';
    background(forest);
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Hello my fellow students! I hope you're ready for today's exciting trial! Man, just \nthe thought of today's trial makes me want to jump for joy. Or is it with joy? UGH \nit doesn't matter! Anyways, let's get into the purpose of this trial...", 30, height/2 + 222);
    go = 2;
 }

else if ((key === ' ') && (screen == 2) && (go == 2))
  {
    name = 'Ahirumono';
    background("black");
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Our poor, poor friend Kaori here seems to have nowhere to turn and nowhere to hide.", 30, height/2 + 222);
    go = 3;
   }

 else if ((key === ' ') && (screen == 2) && (go == 3))
  {
    name = 'Ahirumono';
    background("black");
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Our poor, poor friend Kaori here seems to have nowhere to turn and nowhere to hide. \nSee, last night, while I was", 30, height/2 + 222);
    fill("red"); 
    text("TRYING", 490, height/2 + 274);
    fill("white");
    text("to get my beauty sleep, a murder took place. \n", 600, height/2 + 274);
    go = 4;
   
  }

  else if ((key === ' ') && (screen == 2) && (go == 4))
  {
    name = 'Ahirumono';
    background("black");
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Our poor, poor friend Kaori here seems to have nowhere to turn and nowhere to hide. \nSee, last night, while I was", 30, height/2 + 222);
    fill("red"); 
    text("TRYING", 490, height/2 + 274);
    fill("white");
    text("to get my beauty sleep, a murder took place. \n", 600, height/2 + 274);
    text("And the person next to the dead body was no other than : ", 30, height/2 + 324);
    go = 5;
  }

else if ((key === ' ') && (screen == 2) && (go == 5))
  {
    name = 'Ahirumono';
    background("black");
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Our poor, poor friend Kaori here seems to have nowhere to turn and nowhere to hide. \nSee, last night, while I was", 30, height/2 + 222);
    fill("red"); 
    text("TRYING", 490, height/2 + 274);
    fill("white");
    text("to get my beauty sleep, a murder took place. \n", 600, height/2 + 274);
    text("And the person next to the dead body was no other than : Kaori Kaneshiro!", 30, height/2 + 324);
    go = 6;
   }

  else if ((key === ' ') && (screen == 2) && (go == 6))
    {
      name = 'Ahirumono';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("AHHHHHHAHAHAHAHAH!!!!", 30, height/2 + 222);
      go = 7;
    }

  else if ((key === ' ') && (screen == 2) && (go == 7))
    {
      name = 'Ahirumono';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("AHHHHHHAHAHAHAHAH!!!! Ahahahahhahahaha!!", 30, height/2 + 222);
      go = 8;
    }

  else if ((key === ' ') && (screen == 2) && (go == 8))
    {
      name = 'Ahirumono';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("AHHHHHHAHAHAHAHAH!!!! Ahahahahhahahaha!! Ahh...you guys better not make this boring.", 30, height/2 + 222);
      go = 9;
    }
    
  else if ((key === ' ') && (screen == 2) && (go == 9))
    {
      name = 'Kaori Kaneshiro';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I DIDN'T DO IT I SWEAR! PLEASE, BELIEVE ME EVERYBODY!!", 30, height/2 + 222);
      go = 10;
    }
    
  else if ((key === ' ') && (screen == 2) && (go == 10))
    {
      name = 'Ahirumono';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("HEY! Don't interrupt me. ", 30, height/2 + 222);
      go = 11;
    }

  else if ((key === ' ') && (screen == 2) && (go == 11))
    {
      name = 'Ahirumono';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("HEY! Don't interrupt me. Anyways, would you like to hear the rules of this trial, \ndear friend?", 30, height/2 + 222);
      go = 12;
      
      fill("white"); 
      rect(1208, 405, 380, 60, 20, 20, 20, 20);
      rect(1208, 485, 380, 60, 20, 20, 20, 20);
      option1.pos = {x:1210, y:400};
      option1.w = 350;
      option2.w = 350;
      option2.pos = {x:1210, y:480};
      option1.text = "Tutorial please";
      option2.text = "No thank you";
    }

  else if ((key === ' ') && (screen == 2) && (go == 13))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well, how about we talk about the object used to commit such an act on Takumi?", 30, height/2 + 222);
      go = 14;
    }

  else if ((key === ' ') && (screen == 2) && (go == 14))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("There ain't nothing to talk about!", 30, height/2 + 222);
      go = 14.1;
    }

  else if ((key === ' ') && (screen == 2) && (go == 14.1))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("There ain't nothing to talk about! There's a bloody wodden plank next to...", 30, height/2 + 222);
      image(plank,width/2-200,height/2-200,350,300); 
      go = 14.2;
    }

  else if ((key === ' ') && (screen == 2) && (go == 14.2))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("There ain't nothing to talk about! There's a bloody wodden plank next to...next to... \n", 30, height/2 + 222);
      image(plank,width/2-200,height/2-200,350,300); 
      go = 15;
    }

  else if ((key === ' ') && (screen == 2) && (go == 15))
    {
      name = 'Manzo Chikamonto';
      blank = 40; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("There ain't nothing to talk about! There's a bloody wodden plank next to...next to... \nTakumi...", 30, height/2 + 222);
      go = 16;
    }

  else if ((key === ' ') && (screen == 2) && (go == 16))
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("That doesn't mean it's the weapon though. It could have just been placed there.", 30, height/2 + 222);
      go = 17;
    }

  else if ((key === ' ') && (screen == 2) && (go == 17))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("WHO IN THEIR RIGHT MIND WOULD JUST LEAVE THAT THERE, HUH?!", 30, height/2 + 222);
      go = 18;
    }

  else if ((key === ' ') && (screen == 2) && (go == 18))
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who in their right mind would just kill Takumi, huh?", 30, height/2 + 222);
      go = 19;
    }

  else if ((key === ' ') && (screen == 2) && (go == 19))
    {
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 20;
    }

  else if ((key === ' ') && (screen == 2) && (go == 20))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Now that we're done arguing, let's continue back to the problem at hand.", 30, height/2 + 222);
      go = 21;
    }

  else if ((key === ' ') && (screen == 2) && (go == 21))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("You seem very calm, are you the one who did it, AISHA?!", 30, height/2 + 222);
      go = 22;
    }

  else if ((key === ' ') && (screen == 2) && (go == 22))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*sigh* Takumi died some time between 7 and 8 o'clock and was found in the kitchen. \nSo let's see where everyone was at during that time. First, Kaori, where were you at \nthat time?", 30, height/2 + 222);
      go = 23;
    }

  else if ((key === ' ') && (screen == 2) && (go == 23))
    {
      name = 'Kaori Kaneshiro';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("The kitchen...But when I was leaving from the pantry, Takumi's body just appeared!", 30, height/2 + 222);
      go = 24;
    }

  else if ((key === ' ') && (screen == 2) && (go == 24))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Not possible. Next.", 30, height/2 + 222);
      go = 25;
    }

  else if ((key === ' ') && (screen == 2) && (go == 25))
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(But it could be...)", 30, height/2 + 222);
      go = 26;
    }

  else if ((key === ' ') && (screen == 2) && (go == 26))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I was sleeping in my room after a long day of working out in the gym!", 30, height/2 + 222);
      go = 27;
    }

  else if ((key === ' ') && (screen == 2) && (go == 27))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I was in my usual chair in the library reading historical books when Pearl decided to \ninterrupt my peace.", 30, height/2 + 222);
      go = 28;
    }

  else if ((key === ' ') && (screen == 2) && (go == 28))
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I sincerely apologize if I distracted you. I was just trying to work on an art piece.", 30, height/2 + 222);
      go = 29;
    }

  else if ((key === ' ') && (screen == 2) && (go == 29))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I-I was doing a lap i-in the pool...", 30, height/2 + 222);
      go = 30;
    }

  else if ((key === ' ') && (screen == 2) && (go == 30))
    {
      name = 'Naomi Q’Quinn'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I was looking at pretty flowers in the flower bed in the forest.", 30, height/2 + 222);
      go = 31;
    }

  else if ((key === ' ') && (screen == 2) && (go == 31))
    {
      name = 'Riko Underwood'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I was already fast asleep.", 30, height/2 + 222);
      go = 32;
    }

  else if ((key === ' ') && (screen == 2) && (go == 32))
    {
      name = 'Aisha Monroe'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I was playing darts in the game room with Little Fuyuno.", 30, height/2 + 222);
      go = 33;
    }

  else if ((key === ' ') && (screen == 2) && (go == 33))
    {
      name = 'Little Fuyuno'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Can we STOP with the height jokes...ugh but yes, I was playing games with Aisha.", 30, height/2 + 222);
      go = 34;
    }

  else if ((key === ' ') && (screen == 2) && (go == 34))
    {
      name = 'You'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I was walking around the building for clues, and during that time I did see Manzo \nin the gym.", 30, height/2 + 222);
      go = 35;
    }

  else if ((key === ' ') && (screen == 2) && (go == 35))
    {
      name = 'Ahirumono'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Fuhuhu~ Someone just lied in the past minute~", 30, height/2 + 222);
      go = 36;
    }

  else if ((key === ' ') && (screen == 2) && (go == 36))
    {
      name = 'You'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("You're helping us during this trial?", 30, height/2 + 222);
      go = 37;
    }

  else if ((key === ' ') && (screen == 2) && (go == 37))
    {
      name = 'Ahirumono'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("ONLY if I feel like it, hmph!", 30, height/2 + 222);
      go = 38;
    }

  else if ((key === ' ') && (screen == 2) && (go == 38))
    {
      name = 'Manzo Chikamonto'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("WHICH ONE OF YOU JUST LIED?! SPEAK UP, NOW!", 30, height/2 + 222);
      go = 39;
    }

  else if ((key === ' ') && (screen == 2) && (go == 39))
    {
      name = 'Kyo Neal'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*sigh* Why would they snitch on themselves? Stop with your foolish words.", 30, height/2 + 222);
      go = 40;
    }

  else if ((key === ' ') && (screen == 2) && (go == 40))
    {
      name = 'Ahirumono'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Oh, you all look confused. Well here, take a look.", 30, height/2 + 222);
      go = 41;
    }

  else if ((key === ' ') && (screen == 2) && (go == 41))
    {
      name = 'Ahirumono'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Oh, you all look confused. Well here, take a look.", 30, height/2 + 222);
      
      image(book,width/2-240,height/2-210,500,350);
      go = 42;
    }

  else if ((key === ' ') && (screen == 2) && (go == 42))
    {
      name = 'You'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(Wait, does that say...)", 30, height/2 + 222);
      go = 43;
    }

  else if ((key === ' ') && (screen == 2) && (go == 43))
    {
      name = 'Ahirumono'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Fuhuhu~ Did you find it, did you find it?! Well, time for the reveal!", 30, height/2 + 222);
      go = 44;
    }

  else if ((key === ' ') && (screen == 2) && (go == 44))
    {
      startgame1(); 
    }
    
//after minigame 1
    
  else if ((key === ' ') && (screen == 2) && (go == 45))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("W-WHAT?! N-no, I was in the p-pool during that t-time!", 30, height/2 + 222);
      go = 46;
    }

  else if ((key === ' ') && (screen == 2) && (go == 46))
    {
      name = 'Manzo Chikamonto'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("IT'S TOO LATE MIU. ", 30, height/2 + 222);
      go = 47;
    }

  else if ((key === ' ') && (screen == 2) && (go == 47))
    {
      name = 'Manzo Chikamonto'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("IT'S TOO LATE MIU. HOW COULD U DO THAT TO TAKUMI???", 30, height/2 + 222);
      go = 48;
    }

  else if ((key === ' ') && (screen == 2) && (go == 48))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I DIDN'T! I remember seeing the clock...", 30, height/2 + 222);
      go = 49;
    }

  else if ((key === ' ') && (screen == 2) && (go == 49))
    {
      name = 'Kaori Kaneshiro'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("SEE! It's not me guys!", 30, height/2 + 222);
      go = 50;
    }

  else if ((key === ' ') && (screen == 2) && (go == 50))
    {
      name = 'Miu Aoi'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well it's not me either...I know the book says the pool closes at 7, but I really was \nin the pool at 7!", 30, height/2 + 222);        
      go = 51;                           
    }

  else if ((key === ' ') && (screen == 2) && (go == 51))
    {
      name = 'Aisha Monroe'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Get the clock.", 30, height/2 + 222);
      go = 52;
    }

  else if ((key === ' ') && (screen == 2) && (go == 52))
    {
      name = 'You'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Get the clock...?", 30, height/2 + 222);
      go = 53;
    }

  else if ((key === ' ') && (screen == 2) && (go == 53))
    {
      name = 'You'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Get the clock...? Oh, I get it.", 30, height/2 + 222);
      go = 54;
    }

  else if ((key === ' ') && (screen == 2) && (go == 54))
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Care to explain? Why would someone go and take the clock?", 30, height/2 + 222);
      go = 55;
    }

  else if ((key === ' ') && (screen == 2) && (go == 55))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*sigh* What a fool to not understand...", 30, height/2 + 222);
      go = 56;
    }

  else if ((key === ' ') && (screen == 2) && (go == 56))
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("HEY! WATCH IT.", 30, height/2 + 222);
      go = 57;
    }

  else if ((key === ' ') && (screen == 2) && (go == 57))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Manzo, go to the pool and take a picture of the clock with this.", 30, height/2 + 222);
      go = 57.1;
    }

  else if ((key === ' ') && (screen == 2) && (go == 57.1))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Manzo, go to the pool and take a picture of the clock with this.", 30, height/2 + 222);
      image(Camera,width/2-200,height/2-200,350,300); 
      go = 58;
    }

  else if ((key === ' ') && (screen == 2) && (go == 58))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Hm,I don't know why...but sure!", 30, height/2 + 222);
      go = 59;
    }

  else if ((key === ' ') && (screen == 2) && (go == 59))
    {
      name = ' ';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*A while later*", 30, height/2 + 222);
      go = 60;
    }

  else if ((key === ' ') && (screen == 2) && (go == 60))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("GOT IT!", 30, height/2 + 222);
      go = 61;
    }

  else if ((key === ' ') && (screen == 2) && (go == 61))
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("So hurry and show us already!", 30, height/2 + 222);
      go = 62;
    }

  else if ((key === ' ') && (screen == 2) && (go == 62))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("RELAX. Here.", 30, height/2 + 222);
      go = 62.1;
    }

  else if ((key === ' ') && (screen == 2) && (go == 62.1))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("RELAX. Here.", 30, height/2 + 222);
      go = 63;
      image(clock,width/2-180,height/2-200,350,350); 
    }

  else if ((key === ' ') && (screen == 2) && (go == 63))
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I don't mean to offend anyone, but what is this supposed to prove? Miu said it \nhappened around 7 last night, so why take a picture of it at this time? It's not like \nit is going to match.", 30, height/2 + 222);
      go = 64;
    }

  else if ((key === ' ') && (screen == 2) && (go == 64))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Y-yeah! I wasn't lying...", 30, height/2 + 222);
      go = 65;
    }

  else if ((key === ' ') && (screen == 2) && (go == 65))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Let me see that...", 30, height/2 + 222);
      go = 66;
    }

  else if ((key === ' ') && (screen == 2) && (go == 66))
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Here you go!", 30, height/2 + 222);
      go = 67;
    }

  else if ((key === ' ') && (screen == 2) && (go == 67))
    {
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 68;
    }

  else if ((key === ' ') && (screen == 2) && (go == 68))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Wait! What is that?", 30, height/2 + 222);
      go = 69;
    }

  else if ((key === ' ') && (screen == 2) && (go == 69))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Wait! What is that?", 30, height/2 + 222);
      image(pocketW,width/2-200,height/2-200,350,300); 
      go = 70;
    }

  else if ((key === ' ') && (screen == 2) && (go == 70))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Is there a problem?", 30, height/2 + 222);
      go = 71;
    }

  else if ((key === ' ') && (screen == 2) && (go == 71))
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("What the- where did you get a pocket watch from?!", 30, height/2 + 222);
      go = 72;
    }

  else if ((key === ' ') && (screen == 2) && (go == 72))
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("AND WHEN?!", 30, height/2 + 222);
      go = 73;
    }

  else if ((key === ' ') && (screen == 2) && (go == 73))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I am not obliged to tell peasants like you all where and when I obtain my personal \nitems. ", 30, height/2 + 222);
      go = 74;
    }

  else if ((key === ' ') && (screen == 2) && (go == 74))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I am not obliged to tell peasants like you all where and when I obtain my personal \nitems. But if you must know, I found it in the storage room when we were moving the \nboxes.", 30, height/2 + 222);
      go = 74.1;
    }

  else if ((key === ' ') && (screen == 2) && (go == 74.1))
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I saw you pick up the pocket watch, so I thought bringing the clock here for you \nto check it would be a good idea.", 30, height/2 + 222);
      go = 75;
    }

  else if ((key === ' ') && (screen == 2) && (go == 75))
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well, did you find something at least?", 30, height/2 + 222);
      go = 76;
    }

  else if ((key === ' ') && (screen == 2) && (go == 76))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("The clocks don't match.", 30, height/2 + 222);
      go = 77;
    }

  else if ((key === ' ') && (screen == 2) && (go == 77))
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("They don't?!", 30, height/2 + 222);
      go = 78;
    }

  else if ((key === ' ') && (screen == 2) && (go == 78))
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No. My pocket watch shows that it is 3:50, yet the clock in this photo says that \nit's about 1:50.", 30, height/2 + 222);
      go = 79;
    }

  else if ((key === ' ') && (screen == 2) && (go == 79))
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Look, I know I'm tough and buff, but it wasn't me, so don't look at me!", 30, height/2 + 222);
      go = 80;
    }

  else if ((key === ' ') && (screen == 2) && (go == 80))
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(No one was looking...)", 30, height/2 + 222);
      go = 81;
    }

  else if ((key === ' ') && (screen == 2) && (go == 81))
    {
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("So if the clocks don't match, that means that...", 30, height/2 + 222);
      go = 82;
    }

  else if ((key === ' ') && (screen == 2) && (go == 82) && (lives > 0))
    {
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("So if the clocks don't match, that means that...", 30, height/2 + 222);

      fill("white"); 
      rect(1208, 400, 380, 60, 20, 20, 20, 20);
      rect(1100, 480, 594, 60, 20, 20, 20, 20);
      option1.pos = {x:1210, y:395};
      option2.pos = {x:1100, y:475}; 
      option1.w = 350;
      option2.w = 570;
      option1.text = "Manzo did it.";
      option2.text = "The clock was tampered with.";
    }

            //if manzo did it is clicked 
  else if ((screen == 2) && (go == 200) && (lives > 0))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-400};
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Manzo did it.", 30, height/2 + 222);
      go = 201; 
    }

 else if ((key === ' ') && (screen == 2) && (go == 201) && (lives > 0))
    {
      name = 'Everyone';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 202;
    }

 else if ((key === ' ') && (screen == 2) && (go == 202) && (lives > 0))
    {
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(shoot)", 30, height/2 + 222);
      go = 203;
    }

 else if ((key === ' ') && (screen == 2) && (go == 203) && (lives > 0))
    {
      go = 300; 
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(shoot)", 30, height/2 + 222);
      lives--; 
      
      if (lives > 0)
      {
        name = 'You';
        background(forest);
        liveCount();
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("So if the clocks don't match, that means that...", 30, height/2 + 222);
  
        fill("white"); 
        rect(1208, 400, 380, 60, 20, 20, 20, 20);
        rect(1100, 480, 594, 60, 20, 20, 20, 20);
        option1.pos = {x:1210, y:395};
        option2.pos = {x:1100, y:475}; 
        option1.w = 350;
        option2.w = 570;
        option1.text = "Manzo did it.";
        option2.text = "The clock was tampered with.";
      }
        
      else 
      {
        //go = 204; 
        screen = 5;
        go = 0; 
        option1.pos = {x:-100, y:-100};
        option2.pos = {x:-100, y:-100};
        background(forest);
        textFont(fontMedium);
        readyButton.pos = {x:-100, y:-100};
        background(forest);
        name = 'Ahirumono';
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Well, it seems as though you couldn't provide enough information to free Kaori.", 30, height/2 + 222);
      }
    }

//if clock was tampered with is clicked - correct

  else if ( ( (key === ' ') && (screen == 2) && (go == 83) ) )
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Someone tampered with the clock.", 30, height/2 + 222);
      lives++;
      go = 84; 
    }

 else if ((key === ' ') && (screen == 2) && (go == 84))
    {
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*sigh* Such foolish fitting tactics for such low beings...", 30, height/2 + 222);
      go = 84.1; 
    }

else if ((key === ' ') && (screen == 2) && (go == 84.1))
    {
      
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Foolish or not, this now clears Miu. Thank god.", 30, height/2 + 222);
      go = 85; 
    }

else if ((key === ' ') && (screen == 2) && (go == 85))
    {
      
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("But- But w-who would mess with the c-clocks?", 30, height/2 + 222);
      go = 86; 
    }

else if ((key === ' ') && (screen == 2) && (go == 86))
    {
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who else but the culprit.", 30, height/2 + 222);
      go = 87; 
    }

else if ((key === ' ') && (screen == 2) && (go == 87))
    {
      
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 88; 
    }

else if ((key === ' ') && (screen == 2) && (go == 88))
    {
      
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Guys come on! Don't start sulking now. Look, let's think about these things : \n1. If the clocks were tampered with, then did Takumi really die at 7? and \n2. How come we all believed that the Takumi died at 7? ", 30, height/2 + 222);
      go = 89; 
    }

else if ((key === ' ') && (screen == 2) && (go == 89))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Yes, they are right. Let's take it one question at a time.", 30, height/2 + 222);
      go = 90; 
    }

else if ((key === ' ') && (screen == 2) && (go == 90))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well, the 2 clocks are 2 hours apart, meaning that when Miu said she was in the pool \nat 7:00, it was actually 5:00, which means that Miu has no alibi for 7:00.", 30, height/2 + 222);
      go = 91; 
    }

else if ((key === ' ') && (screen == 2) && (go == 91))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("W-wait no, after I was done swimming, I went to m-my room.", 30, height/2 + 222);
      go = 92; 
    }

else if ((key === ' ') && (screen == 2) && (go == 92))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Doesn't truly count if no one saw you. Can anyone verify her statement?", 30, height/2 + 222);
      go = 93; 
    }

else if ((key === ' ') && (screen == 2) && (go == 93))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 94; 
    }

else if ((key === ' ') && (screen == 2) && (go == 94))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well that means that everyone else besides Aisha and Little Fuyuno have no strong \nalibis, as they were the only 2 together during this time.", 30, height/2 + 222);
      go = 95; 
    }
  
else if ((key === ' ') && (screen == 2) && (go == 95))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Alright, well let's think about this first : We all heard the announcment from \nAhirumono when Takumi was found dead with Kaori next to him, so when we got to the \ncafeteria, did anyone take a glance at the clock?", 30, height/2 + 222);
      go = 96; 
    }

else if ((key === ' ') && (screen == 2) && (go == 96))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Yes, I remember seeing the clock. It was around 7 o'clock. I don't remember the exact \ntime, but it was a little past 7.", 30, height/2 + 222);
      go = 97; 
    }

else if ((key === ' ') && (screen == 2) && (go == 97))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Wait, but then wouldn't that make the pool clock correct? ", 30, height/2 + 222);
      go = 98; 
    }

else if ((key === ' ') && (screen == 2) && (go == 98))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Wait, but then wouldn't that make the pool clock correct? Wait, how do we know that \nKyo's pocket watch is accurate?", 30, height/2 + 222);
      go = 99; 
    }

else if ((key === ' ') && (screen == 2) && (go == 99))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 100; 
    }

else if ((key === ' ') && (screen == 2) && (go == 100))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Did I say something wrong...?", 30, height/2 + 222);
      go = 101; 
    }

else if ((key === ' ') && (screen == 2) && (go == 101))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No, quite the opposite.", 30, height/2 + 222);
      go = 102; 
    }

else if ((key === ' ') && (screen == 2) && (go == 102))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No, quite the opposite. Ahirumono, is this pocket watch correct?", 30, height/2 + 222);
      go = 103.1; 
    }

else if ((key === ' ') && (screen == 2) && (go == 103.1))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Hm...", 30, height/2 + 222);
      go = 104; 
    }

else if ((key === ' ') && (screen == 2) && (go == 104))
    {
      
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Hm...I'll answer that question if you can play an exciting game with little 'ol me. \n", 30, height/2 + 222);
      go = 105; 
    }

else if ((key === ' ') && (screen == 2) && (go == 105))
    {
      
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Hm...I'll answer that question if you can play an exciting game with little 'ol me. \nGAME TIME!", 30, height/2 + 222);
      go = 106; 
    }

else if ((key === ' ') && (screen == 2) && (go == 106))
    {
      startgame2(); 
    }
  
//after minigame 2

  else if ( (screen == 7) && (go == 0) )
    {
      readyButton.pos = {x:-100, y:-100}; 
      name = 'Ahirumono';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...the REAL time is the one displayed on the pocket watch.", 30, height/2 + 222);
      go = 1; 
    }
    else if ( (key === ' ') && (screen == 7) && (go == 1) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Yes...this is making sense now.", 30, height/2 + 222);
      go = 2; 
    }
    else if ( (key === ' ') && (screen == 7) && (go == 2) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Yes...this is making sense now. If Miu was really at the pool after 7, wouldn't \nAhirumono have punished her for breaking the rules?", 30, height/2 + 222);
      go = 3; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 3) )
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Now that you mention it, that does make sense.", 30, height/2 + 222);
      go = 4; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 4) )
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I-I'm sorry for all of the t-trouble I'm c-causing...", 30, height/2 + 222);
      go = 5; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 5) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("It's alright, don't worry Miu. But let's get this straight : since the pocket watch \nis correct, that means that all the other clocks in the building are wrong, correct?", 30, height/2 + 222);
      go = 6; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 6) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("It appears that way.", 30, height/2 + 222);
      go = 7;
    }

    else if ( (key === ' ') && (screen == 7) && (go == 7) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("But to be able to do that, you'll need tools. And the only place where there could \nbe tools is the storage room.", 30, height/2 + 222);
      go = 8; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 8) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Yeah, that is true. Ahirumono told us about that.", 30, height/2 + 222);
      go = 9; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 9) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 10; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 10) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...Well, the closest place to the storage room is...the flower bed.", 30, height/2 + 222);
      go = 11; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 11) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("So then whoever was in the forest during 5:00 is the culprit!", 30, height/2 + 222);
      go = 12; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 12) )
    {
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 13; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 13) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("A-AH WAIT IT WASN'T ME! I SWEAR.", 30, height/2 + 222);
      go = 14; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 14) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Fuhuhu~ We've heard those words before, right Kaori?", 30, height/2 + 222);
      go = 15; 
    }
      
   else if ( (key === ' ') && (screen == 7) && (go == 15) )
    {
      name = 'Kaori Kaneshiro';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 16; 
    }

   else if ( (key === ' ') && (screen == 7) && (go == 16) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well how about we go over alibis again since the time of Takumi's death has been \nconfirmed to be 5:00 and not 7:00.", 30, height/2 + 222);
      go = 17; 
    }

   else if ( (key === ' ') && (screen == 7) && (go == 17) )
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("ME FIRST! I was working out in the gym of course.", 30, height/2 + 222);
      go = 18; 
    }

   else if ( (key === ' ') && (screen == 7) && (go == 18) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Me and Pearl were still in the library at that time.", 30, height/2 + 222);
      go = 19; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 19) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Correct.", 30, height/2 + 222);
      go = 20; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 20) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I had just finished eating and went back to my room.", 30, height/2 + 222);
      go = 20.1; 
    }
      
    else if ( (key === ' ') && (screen == 7) && (go == 20.1) )
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Eating huh? IN THE KITCHEN? RIKO DID YOU DO IT?!.", 30, height/2 + 222);
      go = 20.2; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 20.2) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Relax Manzo. During that time I was heading out to start looking for clues, and I \nsaw Riko go into her room.", 30, height/2 + 222);
      go = 20.3; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 20.3) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("YEAH, MANZO.", 30, height/2 + 222);
      go = 20.4; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 20.4) )
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...Sorry.", 30, height/2 + 222);
      go = 21; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 21) )
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*sigh* Anyways, me and Little Fuyuno were still playing in the game room.", 30, height/2 + 222);
      go = 22; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 22) )
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("True.", 30, height/2 + 222);
      go = 23; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 23) )
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I-I was in the b-bathroom...", 30, height/2 + 222);
      go = 24; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 24) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I...I was still in the flower bed...But it's not me!", 30, height/2 + 222);
      go = 25; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 25) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("But...we must think logically. The storage room has tools, both for repairing and \ngardening. You had the opportunity to get tools to mess with the clocks.", 30, height/2 + 222);
      go = 26; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 26) )
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("N-Naomi...did y-you-", 30, height/2 + 222);
      go = 27; 
    }
      
    else if ( (key === ' ') && (screen == 7) && (go == 27) )
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("DID YOU KILL TAKUMI NAOMI?!", 30, height/2 + 222);
      go = 28; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 28) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Naomi...why...", 30, height/2 + 222);
      go = 29; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 29) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Guys...please...it wasn't me! I did go to look at the flowers, but I didn't touch any \nof the tools!", 30, height/2 + 222);
      go = 29.1; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 29.1) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("But as a botanist, why wouldn’t you touch the gardening tools, especially if you love \nflowers? Would't you want to tend to the flowers?", 30, height/2 + 222);
      go = 29.2; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 29.2) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("W-well...I mean...", 30, height/2 + 222);
      go = 30; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 30) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("CONGRATULATIONS! ", 30, height/2 + 222);
      go = 30.1; 
    }

    else if ( (key === ' ') && (screen == 7) && (go == 30.1) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("CONGRATULATIONS! You all have found the true culprit.", 30, height/2 + 222);
      go = 31; 
    }
      
  else if ( (key === ' ') && (screen == 7) && (go == 31) )
    {
      name = 'Kaori Kaneshiro';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I TOLD YOU GUYS IT WASN'T ME!", 30, height/2 + 222);
      go = 31.1; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 31.1) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Wait...Ahirumono...", 30, height/2 + 222);
      go = 32; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 32) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("The one who killed Takumi is no other tha-", 30, height/2 + 222);
      go = 33; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 33) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Hold it.", 30, height/2 + 222);
      go = 34; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 34) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white');
      text("...what.", 30, height/2 + 222);
      go = 35; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 35) )
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("So, you too feel as though something is off?", 30, height/2 + 222);
      go = 36; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 36) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Of course, only a fool would believe a fool.", 30, height/2 + 222);
      go = 36.1; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 36.1) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("What did you just call-", 30, height/2 + 222);
      go = 36.2; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 36.2) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("A fool.", 30, height/2 + 222);
      go = 36.3; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 36.3) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 37; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 37) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("S-so you guys believe me...?", 30, height/2 + 222);
      go = 38; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 38) )
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I won't speak for the others, but it's not that I believe you, I just find it pretty \nweird how Pearl threw Naomi under the bus.", 30, height/2 + 222);
      go = 39;                          
    }

  else if ( (key === ' ') && (screen == 7) && (go == 39) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I also noticed that. For someone who was so concerened about not offending others, \nit was very unexpected of her.", 30, height/2 + 222);
      go = 39.1; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 39.1) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("You're right, I'm sorry. I'm just trying to get this trial over with...", 30, height/2 + 222);
      go = 39.2; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 39.2) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("People's lives are at risk here, so be careful.", 30, height/2 + 222);
      go = 39.3; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 39.3) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Sorry.", 30, height/2 + 222);
      go = 40; 
    }
  
  else if ( (key === ' ') && (screen == 7) && (go == 40) )
    {
      name = 'Manzo Chikamonto';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("SO WHO IS IT!? I'M TIRED OF ALL OF THIS. KAORI WAS THE FIRST SUSPECT, AND HIS REASON \nFOR BEING THE SUSPECT IS CLEAR CUT, SO WHY ARE WE SWITCHING TO OTHER PEOPLE?! AND \nTHEN AHIRUMONO COMES AND LIES TO US, TELLING US WE FOUND THE SUSPECT?!", 30, height/2 + 222);
      go = 41; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 41) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("OH?! So what, are you calling me untrustworthy?!", 30, height/2 + 222);
      go = 42; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 42) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well, you did just lie to us.", 30, height/2 + 222);
      go = 43; 
    }

  else if ( (key === ' ') && (screen == 7) && (go == 43) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I DON'T WANNA HEAR NOTHING FROM YOU MISSY.", 30, height/2 + 222);
      go = 44; 
    }

 else if ( (key === ' ') && (screen == 7) && (go == 44) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I DON'T WANNA HEAR NOTHING FROM YOU MISSY. IF ANYONE'S UNTRUSTWORTHY, IT'S YOU!", 30, height/2 + 222);
      go = 45; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 45) )
    {
      name = 'Pearl Valencia';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...?", 30, height/2 + 222);
      go = 46; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 46) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("ME?! What did I do?", 30, height/2 + 222);
      go = 47; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 47) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("*Ahem* Before I continue, I would like to apologize for my sudden outburst.", 30, height/2 + 222);
      go = 48; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 48) )
    {
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 49; 
    }
  
else if ( (key === ' ') && (screen == 7) && (go == 49) )
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Just get on with it!", 30, height/2 + 222);
      go = 50; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 50) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well, Riko, while your friend Naomi over here was being accused, you just stayed \nsilent even though you had evidence to potentially save her.", 30, height/2 + 222);
      go = 51; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 51) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("What? Wait...Riko, did you happen to see Naomi in the flower bed?", 30, height/2 + 222);
      go = 52; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 52) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No! If I did then I", 30, height/2 + 222);
      go = 53; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 53) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No! If I did then I...wait.", 30, height/2 + 222);
      go = 54; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 54) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No! If I did then I...wait. Oh my gosh, I remember seeing a suspicious figure from \nthe window of my room...", 30, height/2 + 222);
      go = 55; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 55) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Why didn't you say this before?!", 30, height/2 + 222);
      go = 56; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 56) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I'm sorry! When Ahirumono just said it, it jogged my memory...I'm really sorry \neveryone...", 30, height/2 + 222);
      go = 56.1; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 56.1) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Don't worry, Riko. It's alright", 30, height/2 + 222);
      go = 57; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 57) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Here I am, being called untrusthworhy when your own friend betrayed you. ", 30, height/2 + 222);
      go = 57.1; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 57.1) )
    {
      name = 'Ahirumono';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Here I am, being called untrusthworhy when your own friend betrayed you. Geez, I \nwasn't eveven supposed to get involved...*sigh*", 30, height/2 + 222);
      go = 58; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 58) )
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("What help is that?!. Did you see the figure the whole time?", 30, height/2 + 222);
      go = 59; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 59) )
    {
      name = 'Riko Underwood';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Well, I looked every now and then, and I didn't see anything suspicious. They seemed \nto have just been looking at the flowers...I'm sorry Naomi.", 30, height/2 + 222);
      go = 60; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 60) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("It's alright! Don't worry, I'm just glad I'm cleared.", 30, height/2 + 222);
      go = 61; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 61) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(Cleared and back to square one.)", 30, height/2 + 222);
      go = 62; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 62) )
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("But now...who is there to suspect?", 30, height/2 + 222);
      go = 63; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 63) )
    {
      name = 'Kyo Neal';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("No one but...", 30, height/2 + 222);
      go = 64; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 64) )
    {
      name = 'Kaori Kaneshiro';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Hey, hey. Guys, what are you doing...don't go and turn on me now!", 30, height/2 + 222);
      go = 65; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 65) )
    {
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 66; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 66) )
    {
      name = 'Kaori Kaneshiro';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...Guys", 30, height/2 + 222);
      go = 66.1; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 66.1) )
    {
      name = 'Aisha Monroe';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I get that, but...", 30, height/2 + 222);
      go = 66.2; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 66.2) )
    {
      name = 'Little Fuyuno';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Look man, your the obvious suspect here...", 30, height/2 + 222);
      go = 66.3; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 66.3) )
    {
      name = 'Miu Aoi';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I'm sorry Kaori...", 30, height/2 + 222);
      go = 66.4; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 66.4) )
    {
      name = 'Naomi Q’Quinn';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("This...this can't be...", 30, height/2 + 222);
      go = 67; 
    }

else if ( (key === ' ') && (screen == 7) && (go == 67) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(This can't be true. No way Kaori is the suspect, it's too...obvious. But then, who \nelse could it be?)", 30, height/2 + 222);
      go = 0; 
      screen = 8;
    }

else if ( (key === ' ') && (screen == 8) && (go == 0) && (lives > 0))
    {
      
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Fellow human, please listen to my call.", 30, height/2 + 222);
      go = 1; 
    }

else if ( (key === ' ') && (screen == 8) && (go == 1) && (lives > 0))
    { 
      name = 'You';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(Huh? Who are you?)", 30, height/2 + 222);
      go = 2; 
    }

else if ( (key === ' ') && (screen == 8) && (go == 2) && (lives > 0))
    { 
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("I have hope that you can overcome this adversity. Please, think hard. Some \nquestions you may not know the answer to, but I know you can do it.", 30, height/2 + 222);
      go = 3; 
    }

//minigame3
        
  else if ((key === ' ') && (screen == 8) && (go == 3) && (lives > 0))
    {
      beginButton.pos = {x:-1210, y:-400};
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who is the victim in this trial?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1310, 405, 120, 70, 20, 20, 20, 20);
      rect(1300, 485, 140, 70, 20, 20, 20, 20);
      option1.pos = {x:1310, y:400};
      option1.w = 100; 
      option2.w = 130;
      option2.pos = {x:1300, y:480}; 
      option1.text = "Kaori";
      option2.text = "Takumi";
    }

  else if ( (screen == 8) && (go == 4) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Why can't anyone seem to know the real time?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1115, 405, 570, 60, 20, 20, 20, 20);
      rect(1100, 485, 600, 60, 20, 20, 20, 20);
      option1.pos = {x:1115, y:400};
      option2.pos = {x:1100, y:480}; 
      option1.w = 550;
      option2.w = 580;
      option1.text = "All the clocks were changed";
      option2.text = "Ahirumono is messing with us";
    }

 else if ( (screen == 8) && (go == 5) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Whose pattern of speech changes under pressure?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1310, 405, 130, 70, 20, 20, 20, 20);
      rect(1322, 485, 100, 70, 20, 20, 20, 20);
      option1.pos = {x:1310, y:400};
      option1.w = 100; 
      option2.w = 90;
      option2.pos = {x:1322, y:480}; 
      option1.text = "Naomi";
      option2.text = "Miu";
    }

else if ( (screen == 8) && (go == 6) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who stayed behind in the storage room when you all were moving boxes?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1322, 405, 100, 70, 20, 20, 20, 20);
      rect(1322, 485, 100, 70, 20, 20, 20, 20);
      option1.pos = {x:1322, y:400};
      option1.w = 90; 
      option2.w = 90;
      option2.pos = {x:1322, y:480};
      option1.text = "Kyo";
      option2.text = "Miu";
    }

else if ( (screen == 8) && (go == 7) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who hid the tools and the wooden plank in their box?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1313, 405, 120, 70, 20, 20, 20, 20);
      rect(1322, 485, 100, 70, 20, 20, 20, 20);
      option1.pos = {x:1313, y:400};
      option1.w = 90; 
      option2.w = 90;
      option2.pos = {x:1322, y:480};
      option1.text = "Manzo";
      option2.text = "Miu";
    }

else if ( (screen == 8) && (go == 8) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who changed all the clocks?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1313, 405, 120, 70, 20, 20, 20, 20);
      rect(1322, 485, 100, 70, 20, 20, 20, 20);
      option1.pos = {x:1313, y:400};
      option1.w = 90; 
      option2.w = 90;
      option2.pos = {x:1322, y:480};
      option1.text = "Aisha";
      option2.text = "Miu";
    }


else if ( (screen == 8) && (go == 9) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who is putting up a facade?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1313, 405, 120, 70, 20, 20, 20, 20);
      rect(1322, 485, 100, 70, 20, 20, 20, 20);
      option1.pos = {x:1313, y:400};
      option1.w = 90; 
      option2.w = 90;
      option2.pos = {x:1322, y:480};
      option1.text = "Riko";
      option2.text = "Miu";
    }

else if ( (screen == 8) && (go == 10) && (lives > 0) )
    {
      name = '???';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Who killed Takumi?", 30, height/2 + 222);
      
      liveCount();
      fill("white"); 
      textFont(fontMedium); 
      rect(1303, 405, 140, 70, 20, 20, 20, 20);
      rect(1322, 485, 100, 70, 20, 20, 20, 20);
      option1.pos = {x:1303, y:400};
      option1.w = 90; 
      option2.w = 90;
      option2.pos = {x:1322, y:480};
      option1.text = "Fuyuno";
      option2.text = "Miu";
    }


//after minigame3

  else if ( (key === ' ') && (screen == 9) && (go == 0) )
      {
        option1.pos = {x:-1210, y:-395};
        option2.pos = {x:-1100, y:-475}; 
        
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Miu, it's you, isn't it?", 30, height/2 + 222);
        go = 1; 
      }
  
  else if ( (key === ' ') && (screen == 9) && (go == 1) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("What?! Why me?!", 30, height/2 + 222);
        go = 2; 
      }
  
  else if ( (key === ' ') && (screen == 9) && (go == 2) )
      {
        
        name = 'Kyo Neal';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("I must admit, I too had a feeling about Miu, but my evidence is not concrete.", 30, height/2 + 222);
        go = 2.1; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 2.1) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Stop fooling around! We already cleared her!", 30, height/2 + 222);
        go = 2.2; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 2.2) )
      {
        name = 'Pearl Valencia';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Exactly. We already proved her innocent.", 30, height/2 + 222);
        go = 3; 
      }
        
  else if ( (key === ' ') && (screen == 9) && (go == 3) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Please, hear me out.", 30, height/2 + 222);
        go = 4; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 4) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("But I was already cleared-", 30, height/2 + 222);
        go = 5; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 5) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Ahirumono made it a rule that we had to move the boxes in the storage room at 4:00, \ncorrect?", 30, height/2 + 222);
        go = 6; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 6) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Not answering.", 30, height/2 + 222);
        go = 7; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 7) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("*sigh* Well, it is a rule that he gave us. Around 4:00, we were all in the storage \nroom moving boxes. But if one of you can answer me this : who stayed behind?", 30, height/2 + 222);
        go = 8; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 8) )
      {
        name = 'Riko Underwood';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("It was...", 30, height/2 + 222);
        go = 9; 
      }

   else if ( (key === ' ') && (screen == 9) && (go == 9) )
      {
        name = 'Riko Underwood';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("It was...Miu. ", 30, height/2 + 222);
        go = 10; 
      }

   else if ( (key === ' ') && (screen == 9) && (go == 10) )
        {
          name = 'Riko Underwood';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("It was...Miu. She said she had to check something, so she left the storage room \nafter us.", 30, height/2 + 222);
          go = 11; 
        }
  
   else if ( (key === ' ') && (screen == 9) && (go == 11) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Exactly, and that same storage room is where all the tools and the wooden plank are.", 30, height/2 + 222);
          go = 12; 
        }
  
   else if ( (key === ' ') && (screen == 9) && (go == 12) )
        {
          name = 'Pearl Valencia';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("But how do we know that she actually took them? Stop making assumptions.", 30, height/2 + 222);
          go = 13; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 13) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Miu, let me ask you this : ", 30, height/2 + 222);
          go = 14; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 14) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Miu, let me ask you this : What did you say your alibi was for 5:00?", 30, height/2 + 222);
          go = 15; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 15) )
        {
          name = 'Miu Aoi';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("I said I was in the bathroom...", 30, height/2 + 222);
          go = 16; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 16) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Don't you guys think that's strange?", 30, height/2 + 222);
          go = 17; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 17) )
        {
          name = 'Kyo Neal';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("That was one of the things I noticed. I mean, we asked where you were around 5, and \nsaying you were in the bathroom, which is usually not for too long, is very strange \nto say as an alibi.", 30, height/2 + 222);
          go = 18; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 18) )
        {
          name = 'Miu Aoi';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Well, I-I was...doing something p-personal.", 30, height/2 + 222);
          go = 19; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 19) )
        {
          name = 'Kyo Neal';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("...My apologies then.", 30, height/2 + 222);
          go = 20; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 20) )
        {
          name = 'Aisha Monroe';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Come on! You can't accuse Miu on such weak evidence.", 30, height/2 + 222);
          go = 21; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 21) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Have any of you noticed that Miu's pattern of speech changes when she's being \naccused?", 30, height/2 + 222);
          go = 22; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 22) )
        {
          name = 'Everyone';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("...", 30, height/2 + 222);
          go = 23; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 23) )
        {
          name = 'Pearl Valencia';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("So? It's just the effects of being under pressure. You evidence isn't strong.", 30, height/2 + 222);
          go = 24; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 24) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Miu usually speaks with a stutter, but when under pressure, she speaks normally. \nDoesn't it seem like it should be the other way?", 30, height/2 + 222);
          go = 25; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 25) )
        {
          name = 'Miu Aoi';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("That's j-just how I a-am!", 30, height/2 + 222);
          go = 26; 
        }

  else if ( (key === ' ') && (screen == 9) && (go == 26) )
      {
        name = 'Kyo Neal';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("But it doesn't just disappear under pressure. There's something else to it.", 30, height/2 + 222);
        go = 27; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 27) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("YOU TOO KYO?!", 30, height/2 + 222);
        go = 28; 
      }

    else if ( (key === ' ') && (screen == 9) && (go == 28) )
      {
        name = 'Kyo Neal';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Silence. ", 30, height/2 + 222);
        go = 28.1; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 28.1) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Fiesty. ", 30, height/2 + 222);
        go = 29; 
      }

    else if ( (key === ' ') && (screen == 9) && (go == 29) )
      {
        name = 'Kyo Neal';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("After being accused for the second time, she only started stuttering when she said \nshe was doing 'personal' stuff in the bathroom, meaning her stutter also appears \nwhen she believes that she has a valid excuse to free her from accusations.", 30, height/2 + 222);
        go = 30; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 30) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...", 30, height/2 + 222);
        go = 31; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 31) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...Y-you guys are just making things up!", 30, height/2 + 222);
        go = 32; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 32) )
      {
        name = 'Pearl Valencia';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("This is ridiculous. We already declared that Kaori is the suspect!", 30, height/2 + 222);
        go = 33; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 33) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Pearl, you have also been suspicious. But not in a way that makes you the suspect. \nIt just feels like you're hiding something.", 30, height/2 + 222);
        go = 34; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 34) )
      {
        name = 'Pearl Valencia';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("YOU'RE JUST ACCUSING ANYONE AT THIS POINT!", 30, height/2 + 222);
        go = 35; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 35) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Guys...p-please stop!", 30, height/2 + 222);
        go = 36; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 36) )
      {
        name = 'Naomi Q’Quinn';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Wait...but guys...it kind of makes sense, you know?", 30, height/2 + 222);
        go = 37; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 37) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("How dare you all accuse Miu of such preposterous actions! You all know she would \nnever do something like that! SO WHY ACCUSE HER?!", 30, height/2 + 222);
        go = 38; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 38) )
      {
        name = 'Kyo Neal';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Her voice stuttering is to manipulate us, she stayed behind in the storage room, she \nhas a poor alibi. What more do you want? Come to reality Aisha, you're only defending \nher because she's your best friend.", 30, height/2 + 222);
        go = 39; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 39) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("WELL WHO WOULDN'T DEFEND THEIR BEST FRIEND?", 30, height/2 + 222);
        go = 40; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 40) )
      {
        name = 'Manzo Chikamonto';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("You guys are best friends?", 30, height/2 + 222);
        go = 41; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 41) )
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Everyone, please calm down.", 30, height/2 + 222);
        go = 42; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 42) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Sorry...", 30, height/2 + 222);
        go = 43; 
      }

 else if ( (key === ' ') && (screen == 9) && (go == 43) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Guys, please! I-it's not me!", 30, height/2 + 222);
        go = 44; 
      }

else if ( (key === ' ') && (screen == 9) && (go == 44) )
      {
        name = 'Manzo Chikamonto';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Why should we believe you?", 30, height/2 + 222);
        go = 45; 
      }

  else if ( (key === ' ') && (screen == 9) && (go == 45) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("I-I would never do such a thing! A-a-and do you really think Ahirumono would let me \ntake the t-tools?!", 30, height/2 + 222);
        go = 46; 
      }

//2nd 2C
           
 else if ( (key === ' ') && (screen == 9) && (go == 46) && (lives > 0))
      {
        name = 'You';
        background(forest);
        liveCount();
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("He would because ", 30, height/2 + 222);
  
        fill("white"); 
        textFont(fontMedium);
        rect(1060, 400, 670, 60, 20, 20, 20, 20);
        rect(1025, 480, 740, 60, 20, 20, 20, 20);
        option1.pos = {x:1065, y:395};
        option2.pos = {x:1030, y:475}; 
        option1.w = 640;
        option2.w = 700;
        option1.text = "Anything in this house is ours.";
        option2.text = "Ahirumono doesn't care about tools.";
      }

//wrong option 2 -

else if ((screen == 9) && (go == 200) && (lives > 0))
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1210, y:-400};
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("He would because Ahirumono doesn't care about tools.", 30, height/2 + 222);
      go = 201; 
    }

 else if ((key === ' ') && (screen == 9) && (go == 201) && (lives > 0))
    {
      name = 'Everyone';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 202;
    }

 else if ((key === ' ') && (screen == 9) && (go == 202) && (lives > 0))
    {
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(shoot)", 30, height/2 + 222);
      go = 203;
    }

 else if ((key === ' ') && (screen == 9) && (go == 203) && (lives > 0))
    {
      go = 300; 
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("(shoot)", 30, height/2 + 222);
      lives--; 
      
      if (lives > 0)
      {
        name = 'You';
        background(forest);
        liveCount();
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("He would because ", 30, height/2 + 222);
  
        fill("white"); 
        textFont(fontMedium);
        rect(1060, 400, 670, 60, 20, 20, 20, 20);
        rect(1025, 480, 740, 60, 20, 20, 20, 20);
        option1.pos = {x:1065, y:395};
        option2.pos = {x:1030, y:475}; 
        option1.w = 640;
        option2.w = 700;
        option1.text = "Anything in this house is ours.";
        option2.text = "Ahirumono doesn't care about tools.";
      }
        
      else 
      {
        //go = 204; 
        screen = 5;
        go = 0; 
        option1.pos = {x:-100, y:-100};
        option2.pos = {x:-100, y:-100};
        background(forest);
        textFont(fontMedium);
        readyButton.pos = {x:-100, y:-100};
        background(forest);
        name = 'Ahirumono';
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Well, it seems as though you couldn't provide enough information to free Kaori.", 30, height/2 + 222);
      }
    }

//correct option1 - 
      
  else if ( ( (key === ' ') && (screen == 9) && (go == 47) ) )
    {
      option1.pos = {x:-1210, y:-400};
      option2.pos = {x:-1100, y:-480};
      
      name = 'You';
      background(forest);
      liveCount();
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("He would because anything in this house is ours.", 30, height/2 + 222);
      lives++;
      go = 48; 
    }

  else if ( ( (key === ' ') && (screen == 9) && (go == 48) ) )
    {
      name = 'You';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("He would because anything in this house is ours. The rulebook said so.", 30, height/2 + 222);
      go = 49; 
    }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 49) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("B-b-but still! I-I-I didn't do a-anything!.", 30, height/2 + 222);
        go = 50; 
      }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 50) ) )
      {
        name = 'Riko Underwood';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("I see what you guys are talking about now. Miu's stutter just then was forced, so \nwhat you guys said before must have been true.", 30, height/2 + 222);
        go = 51; 
      }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 51) ) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("No guys stop! IT'S NOT MIU!", 30, height/2 + 222);
        go = 52; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 52) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Let me at least-", 30, height/2 + 222);
        go = 53; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 53) ) )
      {
        name = 'Pearl Valencia';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("No you guys have it all wrong! You're going to let the real culprit just walk away \nand accuse innocent Mi-", 30, height/2 + 222);
        go = 54; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 54) ) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("HEY! ", 30, height/2 + 222);
        go = 55; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 55) ) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("HEY! SILENCE. ", 30, height/2 + 222);
        go = 56; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 56) ) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("HEY! SILENCE. Even I hate this current situation, but let's at least have a fair \ntrial!", 30, height/2 + 222);
        go = 57; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 57) ) )
      {
        name = 'Everyone';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...", 30, height/2 + 222);
        go = 58; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 58) ) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Wow, that worked?", 30, height/2 + 222);
        go = 59; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 59) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Alright, let me recap the murder : ", 30, height/2 + 222);
        go = 60; 
      }

   else if ( ( (key === ' ') && (screen == 9) && (go == 60) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Alright, let me recap the murder : At around 4:00, we all were moving boxes from the \nstorage room. ", 30, height/2 + 222);
        go = 61; 
      }

   else if ( ( (key === ' ') && (screen == 9) && (go == 61) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Alright, let me recap the murder : At around 4:00, we all were moving boxes from the \nstorage room. Before we all left, Miu stayed behind because she had to 'check \nsomething', and that's when she took the supplies she needed.", 30, height/2 + 222);
        go = 62; 
      }

   else if ( ( (key === ' ') && (screen == 9) && (go == 62) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("At some point, between around 4:30 and 5:00, she changed all the clocks in the \nbuilding and killed Takumi with the wooden plank in the cafeteria. ", 30, height/2 + 222);
        go = 63; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 63) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("At some point, between around 4:30 and 5:00, she changed all the clocks in the \nbuilding and killed Takumi with the wooden plank in the cafeteria. And as for Kaori, \nhe just happned to be in the pantry long enough for the murder to take place.", 30, height/2 + 222);
        go = 64; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 64) ) )
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("EXACTLY! I was in the pantry for at LEAST 5 minutes trying to...", 30, height/2 + 222);
        go = 65; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 65) ) )
      {
        name = 'Riko Underwood';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Trying to...?", 30, height/2 + 222);
        go = 66; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 66) ) )
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Find a snack for me and Takumi...", 30, height/2 + 222);
        go = 67; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 67) ) )
      {
        name = 'Riko Underwood';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Oh...I'm sorry Kaori.", 30, height/2 + 222);
        go = 68; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 68) ) )
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Don't worry too much! Takumi wouldn't want me to be sad right now, so I'll do my \nbest!", 30, height/2 + 222);
        go = 68.1; 
      }

else if ( ( (key === ' ') && (screen == 9) && (go == 68.1) ) )
      {
        name = 'Manzo Chikamonto';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("SEE! I told you from the beginning that the plank was the murder weapon!", 30, height/2 + 222);
        go = 68.2; 
      }

else if ( ( (key === ' ') && (screen == 9) && (go == 68.2) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Indeed you did.", 30, height/2 + 222);
        go = 68.3; 
      }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 68.3) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Well, if I-I really killed Takumi with a wooden p-plank, w-wouldn't Kaori have heard \nit?", 30, height/2 + 222);
        go = 68.4; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 68.4) ) )
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("I...I had my headphones on...if only I didn't then...", 30, height/2 + 222);
        go = 68.5; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 68.5) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Even without the headphones, it would have happened. Don't blame yourself, Kaori.", 30, height/2 + 222);
        go = 68.6; 
      }

    else if ( ( (key === ' ') && (screen == 9) && (go == 68.6) ) )
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("You're right...Thank you.", 30, height/2 + 222);
        go = 69; 
      }
           
  else if ( ( (key === ' ') && (screen == 9) && (go == 69) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Wait wait! Y-you said I changed all the clocks, yet what about the clocks in the \nrooms that people were in?! I couldn't have changed those if they were in there!", 30, height/2 + 222);
        go = 70; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 70) ) )
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("*sigh* Did you forget? Dorms don't have clocks. Did you not read the rulebook?", 30, height/2 + 222);
        go = 71; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 71) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Okay but what about the clocks in the gym or the library or the game room or the \ncafeteria?!", 30, height/2 + 222); 
        go = 72; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 72) ) )
      {
        name = 'Manzo Chikamonto';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("As if I NEED clocks to tell the time! I have an internal one!", 30, height/2 + 222);
        go = 72.1; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 72.1) ) )
      {
        name = 'Little Fuyuno';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Yet you couldn't tell that the pool clock was wrong?", 30, height/2 + 222);
        go = 72.2; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 72.2) ) )
      {
        name = 'Manzo Chikamonto';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Hey! I just...didn't feel like using it. It would have been to easy!", 30, height/2 + 222);
        go = 72.3; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 72.3) ) )
      {
        name = 'Little Fuyuno';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Sure...", 30, height/2 + 222);
        go = 73; 
      }

 else if ( ( (key === ' ') && (screen == 9) && (go == 73) ) )
      {
        name = 'Riko Underwood';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Well, as for me, there was no need for me to check the time when I was eating.", 30, height/2 + 222);
        go = 74; 
      }

 else if ( ( (key === ' ') && (screen == 9) && (go == 74) ) )
      {
        name = 'Kyo Neal';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Same with reading.", 30, height/2 + 222);
        go = 75; 
      }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 75) ) )
        {
          name = 'Little Fuyuno';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Me and Aisha were having too much fun playing games to actually check the time.", 30, height/2 + 222);
          go = 76; 
        }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 76) ) )
        {
          name = 'Miu Aoi';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("AND NONE OF YOU LOOK AT THE CLOCK?! ONCE?!", 30, height/2 + 222);
          go = 77; 
        }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 77) ) )
        {
          name = 'Everyone';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("...", 30, height/2 + 222);
          go = 78; 
        }
  
  else if ( ( (key === ' ') && (screen == 9) && (go == 78) ) )
        {
          name = 'Ahirumono';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("*sigh* This is the first trial after all. They probably didn't think about how \nimportant time is for a trial.", 30, height/2 + 222);
          go = 78.1; 
        }

  else if ( ( (key === ' ') && (screen == 9) && (go == 78.1) ) )
        {
          name = 'Miu Aoi';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("So then how did you guys know that it was 5:00?! Or even 7:00?!", 30, height/2 + 222);
          go = 78.2; 
        }

    else if ( ( (key === ' ') && (screen == 9) && (go == 78.2) ) )
        {
          name = 'Kyo Neal';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("If you know the time you did one thing before, you can figure it out.", 30, height/2 + 222);
          go = 78.3; 
        }

   else if ( ( (key === ' ') && (screen == 9) && (go == 78.3) ) )
        {
          name = 'Riko Underwood';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Exactly, we all went to the storage room at 4:00 and finished after about 30 minutes, \nso figuring out what we did 30 minutes after that wouldn't be so hard.", 30, height/2 + 222);
          go = 78.4; 
        }

     else if ( ( (key === ' ') && (screen == 9) && (go == 78.4) ) )
        {
          name = 'Little Fuyuno';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("Or even figuring out what you did 2 hours after when you were doing the same thing \nfor a long time.", 30, height/2 + 222);
          go = 79; 
        }
  
  else if ( (key === ' ') && (screen == 9) && (go == 79) )
        {
          name = 'You';
          background(forest);
          textBox(); 
          textSize(40); 
          fill('white'); 
          text("And, if anyone else needs more proof, we could always check Miu's room for the tools.", 30, height/2 + 222);
          go = 80; 
        }

    else if ( ( (key === ' ') && (screen == 9) && (go == 80) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("!", 30, height/2 + 222);
        go = 81; 
      }

  else if ( ( (key === ' ') && (screen == 9) && (go == 81) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...", 30, height/2 + 222);
        go = 82; 
      }

//miu admits defeat 
    
 else if ( ( (key === ' ') && (screen == 9) && (go == 82) ) )
      {
        screen = 10;
        go = 0; 
        keyPressed(); 
      }
  
                 
  else if ( ( (key === ' ') && (screen == 10) && (go == 0) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...Fine. ", 30, height/2 + 222);
        go = 1; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 1) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...Fine. I did it.", 30, height/2 + 222);
        go = 2; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 2) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...Fine. I did it. So what.", 30, height/2 + 222);
        go = 3; 
      }

    else if ( ( (key === ' ') && (screen == 10) && (go == 3) ) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("What...", 30, height/2 + 222);
        go = 4; 
      }
      
    else if ( ( (key === ' ') && (screen == 10) && (go == 4) ) )
      {
        name = 'Manzo Chikamonto';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("You killed...YOU KILLED TAKUMI?", 30, height/2 + 222);
        go = 5; 
      }

    else if ( ( (key === ' ') && (screen == 10) && (go == 5) ) )
      {
        name = 'Naomi Q’Quinn';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Why...", 30, height/2 + 222);
        go = 6; 
      }

    else if ( ( (key === ' ') && (screen == 10) && (go == 6) ) )
      {
        name = 'Little Fuyuno';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("This has to be a joke.", 30, height/2 + 222);
        go = 7; 
      }

    else if ( ( (key === ' ') && (screen == 10) && (go == 7) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Whatever. Ahirumono, just get on with the execution.", 30, height/2 + 222);
        go = 8; 
      }

    else if ( ( (key === ' ') && (screen == 10) && (go == 8) ) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("W-WAIT! MIU...why? Why did you do it?! WHY?! WHAT DID TAKUMI DO TO DESERVE THIS?!", 30, height/2 + 222);
        go = 9; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 9) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Because, he was annoying. I don't understand how you all dealt with him.", 30, height/2 + 222);
        go = 10; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 10) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Because, he was annoying. I don't understand how you all dealt with him. All he did \nwas sulk around all day and eat our food.", 30, height/2 + 222);
        go = 11; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 11) ) )
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("But...Miu, that doesn't give you the right to kill him!", 30, height/2 + 222);
        go = 12; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 12) ) )
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Ahirumono, get this over with.", 30, height/2 + 222);
        go = 13; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 13) ) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Aaaaaaalrighty!", 30, height/2 + 222);
        go = 14; 
      }

  else if ( ( (key === ' ') && (screen == 10) && (go == 14) ) )
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Aaaaaaalrighty! Cast your votes on who the murderer is!", 30, height/2 + 222);
        go = 15; 
      }

    else if ( (key === ' ') && (screen == 10) && (go == 15) ) 
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...", 30, height/2 + 222);

        fill("white"); 
        textFont(fontMedium); 
        rect(1322, 405, 100, 70, 20, 20, 20, 20);
        rect(1322, 485, 100, 70, 20, 20, 20, 20);
        option1.pos = {x:1322, y:400};
        option1.w = 90; 
        option2.w = 90;
        option2.pos = {x:1322, y:480};
        option1.text = "Miu";
        option2.text = "Miu";

      }

    else if ( (key === ' ') && (screen == 10) && (go == 16) ) 
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("(I don't want to do this. But for hope, I must.)", 30, height/2 + 222);

        fill("white"); 
        textFont(fontMedium); 
        rect(1322, 405, 100, 70, 20, 20, 20, 20);
        rect(1322, 485, 100, 70, 20, 20, 20, 20);
        option1.pos = {x:1322, y:400};
        option1.w = 90; 
        option2.w = 90;
        option2.pos = {x:1322, y:480};
        option1.text = "Miu";
        option2.text = "Miu";
      }

  else if ( (key === ' ') && (screen == 10) && (go == 17) ) 
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("THE RESULTS ARE IN! ", 30, height/2 + 222);
        go = 18;

        option1.pos = {x:-1322, y:-400};
        option2.pos = {x:-1322, y:-480};
        
      }

    else if ( (key === ' ') && (screen == 10) && (go == 18) ) 
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("THE RESULTS ARE IN! And it seems as though, you guys have determined that Miu is the \nculprit. ", 30, height/2 + 222);
        go = 19;
      }
      
    else if ( (key === ' ') && (screen == 10) && (go == 19) ) 
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("THE RESULTS ARE IN! And it seems as though, you guys have determined that Miu is the \nculprit. And to that I say...", 30, height/2 + 222);
        go = 20;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 20) ) 
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("YOU ARE ALL CORRECT! MIU IS INDEED THE MURDERER! ", 30, height/2 + 222);
        go = 21;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 21) ) 
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("YOU ARE ALL CORRECT! MIU IS INDEED THE MURDERER! AHAHAHHHHAHAHAHAHHA! ", 30, height/2 + 222);
        go = 21.1;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 21.1) ) 
      {
        name = 'Ahirumono';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("YOU ARE ALL CORRECT! MIU IS INDEED THE MURDERER! AHAHAHHHHAHAHAHAHHA! Now follow me \nfor your punishment Miu!", 30, height/2 + 222);
        go = 22;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 22) ) 
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...", 30, height/2 + 222);
        go = 23;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 23) ) 
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...Sorry, Aisha.", 30, height/2 + 222);
        go = 24;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 24) ) 
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Miu...MIU WAIT!", 30, height/2 + 222);
        go = 25;
      }

      else if ( (key === ' ') && (screen == 10) && (go == 25) ) 
      {
        name = 'Miu Aoi';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("...", 30, height/2 + 222);
        go = 26;
      }   

      else if ( (key === ' ') && (screen == 10) && (go == 26) ) 
      {
        name = 'Aisha Monroe';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Miu...", 30, height/2 + 222);
        go = 27;
      } 

      else if ( (key === ' ') && (screen == 10) && (go == 27) ) 
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Thanks a lot! You...you saved me. You believed in me and stuck with me. ", 30, height/2 + 222);
        go = 28;
      } 

       else if ( (key === ' ') && (screen == 10) && (go == 28) ) 
      {
        name = 'Kaori Kaneshiro';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("You had hope in me. Thank you.", 30, height/2 + 222);
        go = 29;
      } 

       else if ( (key === ' ') && (screen == 10) && (go == 29) ) 
      {
        name = 'You';
        background(forest);
        textBox(); 
        textSize(40); 
        fill('white'); 
        text("Anytime.", 30, height/2 + 222);
        go = 0;
        screen = 11
      } 

//finished ending screen
         
       /*else if ( (key === ' ') && (screen == 10) && (go == 30) ) 
      {
        screen = 11;
        go = 0;
      } */

       else if ( (key === ' ') && (screen == 11) && (go == 0) ) 
      {
      textFont(fontItalic);
        textAlign(CENTER); 
        background("black");
        textSize(30); 
        fill('white');                       
        text("Hope is something that can see when you're close to the finish \nline, and a lot of times, it's not something you can see very clearly. You have \nto work hard, and then your hard work will pay off, \nhelping both you and those around you ", width/2, height/2-80);
        go = 0.1;
      } 
         
     else if ( (key === ' ') && (screen == 11) && (go == 0.1) ) 
    {
      textFont(fontMedium); 
      textAlign(LEFT);
      name = 'Pearl Valencia';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 0.2;
    } 

     else if ( (key === ' ') && (screen == 11) && (go == 0.2) ) 
    {
      name = 'Pearl Valencia';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Ha. ", 30, height/2 + 222);
      go = 0.3;
    } 

   else if ( (key === ' ') && (screen == 11) && (go == 0.3) ) 
    {
      name = 'Pearl Valencia';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Ha. Didn't think they would get this far.", 30, height/2 + 222);
      go = 0.4;
    } 

   else if ( (key === ' ') && (screen == 11) && (go == 0.4) ) 
    {
      name = 'Ahirumono';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Pearl, hush.", 30, height/2 + 222);
      go = 0.5;
    } 

   else if ( (key === ' ') && (screen == 11) && (go == 0.5) ) 
    {
      name = 'Pearl Valencia';
      background("black");
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Yes sir.", 30, height/2 + 222);
      go = 1;
    } 
        
    else if ( (key === ' ') && (screen == 11) && (go == 1) ) 
      {
        blank = 0; 
        go = 0
        designHome(); 
      } 


  

// ending / death / failed screen //
      
  else if ( (key === ' ') && (screen == 5) && (go == 0) )
    {
      option1.pos = {x:-100, y:-100};
      option2.pos = {x:-100, y:-100};
      name = 'Kaori Kaneshiro';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("WHAT?! COME ON, IT WASN'T ME! Guys...please...", 30, height/2 + 222);
      go = 1;
    }

  else if ((key === ' ') && (screen == 5) && (go == 1))
    {
      name = 'Everyone';
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("...", 30, height/2 + 222);
      go = 2;
    }

  else if ((key === ' ') && (screen == 5) && (go == 2))
    {
      name = 'Ahirumono'; 
      background(forest);
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Bye bye,", 30, height/2 + 222);
      go = 3;
    }

  else if ((key === ' ') && (screen == 5) && (go == 3))
    {
      name = 'Ahirumono'; 
      background('black');
      textBox(); 
      textSize(40); 
      fill('white'); 
      text("Bye bye, Kaori.", 30, height/2 + 222);
      go = 4;
    }

  else if ((key === ' ') && (screen == 5) && (go == 4))
    {
      background("black");
      textFont(fontItalic);
      textSize(90); 
      fill('white'); 
      fill("white"); 
      rect(713, 454, 110, 70, 20, 20, 20, 20);
      text("Retry?", width/2-130, height/2);
      textFont(fontRegular);
      readyButton.pos = {x:width/2, y:height/2+100};
      readyButton.text = "Yes";
      readyButton.w = 100; 
    }
    
}

function startgame1()
{
  background(minigame1BG); 
  fill(0, 0, 0, 95)
  rect(width/2, height/2+100, 1400, 460, 20, 20, 20, 20);
  fill('white'); 
  textSize(35);
  text("                       HEY HEY HEY! Ahirumono with your instructions : \n-Collect my handsome evil self to gain points. \n-The more points you get, the closer you get to revealing the truth. \n-Be careful, however, as losing points could decrease the amount of letters displayed. \n-DON'T LET MY HANDSOME EVIL SELF TOUCH THE GROUND or I will take your points! \n-Don't collect my handsome good side! Instead, let my handsome good side fall. \n-When the score count turns red, that means your score is in the negatives. \n-I advise that you don't let your score drop under 0 after you get the second letter... \n-The game will end once all letters are shown. \n-Enjoy.", 30, height/2-90)
  image(AhirumonoTalks,width/2-700,height/2-255,130,130); 
  fill("white"); 
  rect(width/2, height/2-195, 320, 70, 20);
  beginButton.pos = {x:width/2, y:height/2-200};
  
}

function startgame2()
{
  screen = 6;
  go = 0; 
  scoreMG2 = 0;
  background(minigame2BG); 
  fill(0, 0, 0, 95)
  rect(width/2, height/2+30, 1400, 250, 20, 20, 20, 20);
  fill('white'); 
  textSize(35);
  text("                      HEY HEY HEY! Ahirumono with your instructions again : \n-The 2 versions of me will teleport around the screen. \n-Click on evil me to gain a point, but you will loose a point if you click on my good side. \n-Once you hit 20 points, I'll tell you the truth, but once you hit 3 points, don't go below 0. \n-Enjoy.", 30, height/2-50)
  image(AhirumonoTalks,width/2-700,height/2-225,130,130); 
  fill("white"); 
  rect(width/2, height/2-195, 320, 70, 20);
  beginButton.pos = {x:width/2, y:height/2-200};
}

function textBox()
{
  nameSpeaking(); 
  fill(0, 0, 0, 95)
  rect(width/2, height-93, 1400, 160, 20, 20, 20, 20);
}

function nameSpeaking()
{ 
  textSize(40); 
  fill('white'); 
  text(name, 30, height/2+160); 
  if (name == 'Ahirumono')
  {
    if  ( ( (screen == 2) && (go == 41) ) || ( (screen == 2) && (go == 2) ) )
    {
      image(Ahirumono,-width,-height,10,10); 
    }
    else if ((screen == 5) && (go == 3))
    {
      image(FalAG,width/2-335,height/2-280,650,650); 
    }
    else 
    {
      image(Ahirumono,width/2-320,height/2-300,650,650); 
    }
  }
    
  else if (name == 'Little Fuyuno' )
  {
    image(Little_Fuyuno,width/2-290,height/2-230,550,550);
  }

  else if (name == 'Aisha Monroe' )
  {
    if (go == 57.1)
    {
      image(aisha,-width,-height,10,10); 
    }
    else 
    {
      image(aisha,width/2-320,height/2-300,650,650);
    }
  }

  else if (name == 'Naomi Q’Quinn' )
  {
    image(naomi,width/2-320,height/2-300,650,650);
  }

  else if (name == 'Miu Aoi' )
  {
    if ( (screen == 2) && (go == 69) )
    {
      image(Miu,-width/2,-height,650,650);
    }
    else 
    {
      image(Miu,width/2-320,height/2-300,650,650);
    }
  }
    
  else if (name == 'Kyo Neal' )
  {
    image(Kyo,width/2-320,height/2-300,650,650);
  }

  else if (name == 'Riko Underwood' )
  {
    image(Riko,width/2-320,height/2-300,650,650);
  }

  else if (name == 'Pearl Valencia' )
  {
    image(pearl,width/2-320,height/2-300,650,650);
  }

  else if (name == 'Kaori Kaneshiro' )
  {
    image(kaori,width/2-320,height/2-300,650,650);
  }
    
  else if (name == 'Manzo Chikamonto' )
  {
      if ( (go == 14.1) || (go == 14.2) || (go == 15) || (go == 62.1) )
      {
        image(Ahirumono,-width,-height,10,10); 
      }
      else 
      {
        image(manzo,width/2-320,height/2-300,650,650);
      }
  }
    
  if ((go == 15) && (blank == 40))
  {
    image(takumi,width/2-320,height/2-300,650,650);
  }

  if ((screen == 2) && (go == 2))
  {
    image(kaori,width/2-320,height/2-300,650,650);
  }
}

/*function music()
{
  if (screen == 0)
  {
    titleSong.play(); 
  }
  else if ( ((screen == 2) && (go == 6)) || ((screen == 10) && (go == 21)) )
  {
    scarySong.play(); 
  }
  else 
  {
    titleSong.stop(); 
    scarySong.stop(); 
  }
}*/

function Game1()
{
  
  if (screen == 4)
    {  
      background(minigame1BG); 
      fill(0,0,0, 90);
      rect(width/2,height/2,1424,710);
      
      // letter boxes 
      textFont(fontRegular);
      fill('white'); 
      textSize(100); 
      text("Who Is Lying?", 480, 100); 
      fill(202, 223, 209, 98);
      rect(180, 200, 150, 150, 20);
      rect(380, 200, 150, 150, 20);
      rect(580, 200, 150, 150, 20);
      rect(780, 200, 150, 150, 20);
      rect(980, 200, 150, 150, 20);
      rect(1180, 200, 150, 150, 20);
      miu(); 
      
    if ((scoreMG1 < 14) && (scoreMG1 >= 0))
      {
        textSize(40);
        fill('white'); 
        text('score : ' + scoreMG1, 60, height/2-40);
      }

    else if (scoreMG1 < 0)
      {
        if (blank == 3)
          {
            text('', 60, height/2-40);
          }
        else 
        {
          textSize(40);
          fill('red'); 
          text('score :' + scoreMG1, 60, height/2-40);
        }
      } 
    
    else 
      {
        text('', 60, height/2-40);
      }

      if (blank == 3)
      {
        if (scoreMG1 < 0)
        {
          catcher.vel.x = 0;
          catcher.pos = {x:-100,y:-100};
          fallingObject.pos = {x:-300, y:-300}; 
          fallingObject.vel.y = 0;
          fallingObject2.pos = {x:-300, y:-300}; 
          fallingObject2.vel.y = 0;

          image(teasing,115,135,130,130);  
          image(teasing,315,135,130,130); 
          image(teasing,515,135,130,130); 
          image(teasing,713,135,130,130); 
          image(teasing,913,135,130,130); 
          image(teasing,1113,135,130,130); 
          
          fill(0,0,0, 90);
          rect(width/2,height/2,1424,710);
      
          fill(202, 223, 209, 98);
          rect(width/2, height/2+60, 1400, 70, 20, 20, 20, 20);
          textFont(fontMedium);
          fill('white'); 
          textSize(50);
          textAlign(LEFT); 
          
          image(AhirumonoTalks,width/2-700,height/2-100,130,130); 
          text("Fuhuhu~ Looks like someone lost...", 30, height/2+70);
      
          fill("white"); 
          rect(1300, height/2+150, 100, 90, 20, 20, 20, 20);
          readyButton.pos = {x:1300, y:height/2+150};
          readyButton.w = 90; 
          readyButton.h = 60;
          readyButton.text = '...';
        }
      }
      
      //catcher.addImage(catcherMG1);
      //catcher.scale = 0.2;
      fallingObject.addImage(FalAG);
      fallingObject2.addImage(FalAB);
      fallingObject.scale = 0.1;
      fallingObject2.scale = 0.1;
      
      if(fallingObject.y > height+10)
      {
        fallingObject.y = 0;
        fallingObject.x = random(100, width-120);
        fallingObject.vel.y = random(8,12);
        scoreMG1--; 
      }

      if(fallingObject2.y > height+10)
      {
        fallingObject2.y = 0;
        fallingObject2.x = random(100, width-120);
        fallingObject2.vel.y = random(8,12);
      }
      
      
      //move catcher
      if (kb.pressing('left'))
      {
        catcher.vel.x = -11; 
      }
      else if (kb.pressing('right'))
      {
        catcher.vel.x = 11; 
      }
      else
      {
        catcher.vel.x = 0;
      }
    
      if (catcher.x >= 1270)
      {
        catcher.x = 1270;
      }
      else if (catcher.x <= 150)
      {
        catcher.x = 150; 
      }
    
      //collide
    
      if(fallingObject.collides(catcher))
      {
        fallingObject.y = 0;
        fallingObject.x = random(100, width-120);
        fallingObject.vel.y = random(8,12); 
        fallingObject.direction = "down"; 
        scoreMG1++; 
      }

      if(fallingObject2.collides(catcher))
      {
        fallingObject2.y = 0;
        fallingObject2.x = random(100, width-120);
        fallingObject2.vel.y = random(8,12); 
        fallingObject2.direction = "down"; 
        scoreMG1--;
      }
      
    }

}

function miu()
{ 
  
  if (scoreMG1 < 4)
  {
    textSize(140);
    fill('white'); 
    text("  ", 135, 240); 
  }
  else if ((scoreMG1 >= 4) && (scoreMG1 < 6))
  {
    textSize(140);
    fill('white'); 
    text("M", 135, 240); 
  }
  else if ((scoreMG1 >= 6) && (scoreMG1 < 8))
  {
    textSize(140);
    fill('white'); 
    text("M", 135, 240); 
    text("I", 360, 240); 
    blank = 3; 
  }
  else if ((scoreMG1 >= 8) && (scoreMG1 < 10))
  {
    textSize(140);
    fill('white'); 
    text("M", 135, 240); 
    text("I", 360, 240); 
    text("U", 555, 240); 
    blank = 3; 
  }
  else if ((scoreMG1 >= 10) && (scoreMG1 < 12))
  {
    textSize(140);
    fill('white'); 
    text("M", 135, 240); 
    text("I", 360, 240); 
    text("U", 555, 240); 
    text("A", 750, 240); 
    blank = 3; 
  }
  else if ((scoreMG1 >= 12) && (scoreMG1 < 14))
  {
    textSize(140);
    fill('white'); 
    text("M", 135, 240); 
    text("I", 360, 240); 
    text("U", 555, 240); 
    text("A", 750, 240); 
    text("O", 945, 240); 
    blank = 3; 
  }
 else if (scoreMG1 == 14)
  {
    background(minigame1BG); 
    fill(0,0,0, 90);
    rect(width/2,height/2,1424,710);
    lives++;
    
    // letter boxes 
    textFont(fontRegular);
    fill('white'); 
    textSize(100); 
    text("Who Is Lying?", 480, 100); 
    fill(202, 223, 209, 98);
    rect(180, 200, 150, 150, 20);
    rect(380, 200, 150, 150, 20);
    rect(580, 200, 150, 150, 20);
    rect(780, 200, 150, 150, 20);
    rect(980, 200, 150, 150, 20);
    rect(1180, 200, 150, 150, 20);
    
    textSize(140);
    fill('white'); 
    text("M", 135, 240); 
    text("I", 360, 240); 
    text("U", 555, 240); 
    text("A", 750, 240); 
    text("O", 945, 240);  
    text("I", 1160, 240); 

    catcher.vel.x = 0;
    catcher.pos = {x:-100,y:-100};
    fallingObject.pos = {x:-300, y:-300}; 
    fallingObject.vel.y = 0;
    fallingObject2.pos = {x:-300, y:-300}; 
    fallingObject2.vel.y = 0;

    fill(0,0,0, 90);
    rect(width/2,height/2,1424,710);

    fill(202, 223, 209, 98);
    rect(width/2, height/2+60, 1400, 70, 20, 20, 20, 20);
    textFont(fontMedium);
    fill('white'); 
    textSize(50);
    textAlign(LEFT); 
    image(AhirumonoTalks,width/2-700,height/2-100,130,130); 
    text("Fuhuhu~ Looks like you figured it out! THE LIAR IS NO OTHER THAN...", 30, height/2+70);

    fill("white"); 
    rect(1300, height/2+150, 100, 90, 20, 20, 20, 20);
    readyButton.pos = {x:1300, y:height/2+150};
    readyButton.w = 90; 
    readyButton.h = 60;
    readyButton.text = '...';
  }
}

function Game2()
{
  if ( (screen == 6) && (go == 1) )
    {
      beginButton.pos = {x:-100, y:-100}; 
      background(minigame2BG); 
      fill(0,0,0, 90);
      rect(width/2,height/2,1424,710);
      
      textSize(40);
      fill('white'); 
      text('score : ' + scoreMG2, 60, 60);

      if (scoreMG2 >= 3)
      {
        blank = 100; 
      }
      
      if ((scoreMG2 < 0) && (blank == 100))
      {
          fill(202, 223, 209, 98);
          rect(width/2, height/2+60, 1400, 70, 20, 20, 20, 20);
          textFont(fontMedium);
          fill('white'); 
          textSize(50);
          textAlign(LEFT); 
          image(AhirumonoTalks,width/2-700,height/2-100,130,130); 
          text("Fuhuhu~ Looks like someone lost...", 30, height/2+70);
      
          fill("white"); 
          rect(1300, height/2+150, 100, 90, 20, 20, 20, 20);
          readyButton.pos = {x:1300, y:height/2+150};
          readyButton.w = 90; 
          readyButton.h = 60;
          readyButton.text = '...';
      }

      else if (scoreMG2 == 20)
      {
        fill(0,0,0, 90);
        rect(width/2,height/2,1424,710);
    
        fill(202, 223, 209, 98);
        rect(width/2, height/2+60, 1400, 70, 20, 20, 20, 20);
        textFont(fontMedium);
        fill('white'); 
        textSize(50);
        textAlign(LEFT); 
        image(AhirumonoTalks,width/2-700,height/2-100,130,130); 
        text("Fuhuhu~ Looks like I must tell you that...", 30, height/2+70);
    
        fill("white"); 
        rect(1300, height/2+150, 100, 90, 20, 20, 20, 20);
        readyButton.pos = {x:1300, y:height/2+150};
        readyButton.w = 90; 
        readyButton.h = 60;
        readyButton.text = '...';
      }
      
    }
  
}

function moveQ()
{
  if (screen == 6)
  {    
    
    if (scoreMG2 == 20)
  {
    background(minigame2BG); 
    target.x = -100; 
    target.y = -100;
    target.scale = 0.00001;
  }
      
   if ( (screen == 6) && (go == 1) && ( ( (scoreMG2 < 20) && (scoreMG2 >= 0) && (blank !==100 ) ) || ( (scoreMG2 < 20) && (scoreMG2 >= 0) && (blank == 100 ) )  || ( (scoreMG2 <= 0) && (blank !== 100 ) )  ) )
    
  {   
    target.x = random(120, 1300); 
    target.y = random(120, 600); 
    target.scale = random(0.1, 0.2); 

  if ( (target.y <= 500) && (target.y >=260) )
    {
      target.y = 120; 
      
        if ((target.x <= 300) && (target.y < 160))
        {
          target.y = random(550, 600);
        }
      
    }
    
      if (random() > 0.5) 
      {
        target.addImage(FalAG)
        counter = 1;
      }
      else 
      {
        target.addImage(FalAB)    
        counter = 0;
      }
    
  }
    
  else if ( (scoreMG2 < 0) && (blank == 100) )
  {
    background(minigame2BG); 
    target.x = -100; 
    target.y = -100;
    target.scale = 0.00001;
  }
  
  }
  
}


function failed()
{ 
    screen = 5;
    go = 0; 
    option1.pos = {x:-100, y:-100};
    option2.pos = {x:-100, y:-100};
    background(forest);
    textFont(fontMedium);
    readyButton.pos = {x:-100, y:-100};
    background(forest);
    name = 'Ahirumono';
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("Well, it seems as though you couldn't provide enough information to free Kaori.", 30, height/2 + 222);
    //keyPressed(); 
 }


function failed2()
{ 
    screen = 5;
    go = 4; 
    option1.pos = {x:-100, y:-100};
    option2.pos = {x:-100, y:-100};
    background("black");
    textFont(fontMedium);
    readyButton.pos = {x:-100, y:-100};
    background("black");
    name = '???';
    textBox(); 
    textSize(40); 
    fill('white'); 
    text("I guess...I chose the wrong hero.", 30, height/2 + 222);
    //keyPressed(); 
 }


function mousePressed()
{
  keyPressed(); 
}


function liveCount()
{
  if (lives == 5)
  {
    image(hearts, width-100, 20, 80, 80);
    image(hearts, width-190, 20, 80, 80);
    image(hearts, width-280, 20, 80, 80);
    image(hearts, width-370, 20, 80, 80);
    image(hearts, width-460, 20, 80, 80);
  }
  else if (lives == 4)
  {
    image(hearts, width-100, 20, 80, 80);
    image(hearts, width-190, 20, 80, 80);
    image(hearts, width-280, 20, 80, 80);
    image(hearts, width-370, 20, 80, 80);
  }

  else if (lives == 3)
  {
    image(hearts, width-100, 20, 80, 80);
    image(hearts, width-190, 20, 80, 80);
    image(hearts, width-280, 20, 80, 80);
  }
    
  else if (lives == 2)
  {
    image(hearts, width-100, 20, 80, 80);
    image(hearts, width-190, 20, 80, 80);
  }

  else if (lives == 1)
  {
    image(hearts, width-100, 20, 80, 80);

  }

  else if (lives == 0)
  {
    image(hearts, -100, -100, 80, 80);
    go = 0;
    scene = 5;
    option1.pos = {x:-100, y:-100};
    option2.pos = {x:-100, y:-100};
    //failed(); 
    keyPressed(); 

  }

  else if (lives > 5)
  {
    lives = 5;
  }
    textFont(fontMedium);
}

