var canvas = document.getElementsByTagName("canvas")[0]
//fillrect() //make a grey section on the left -> toolbox
var ctx = canvas.getContext("2d");
var mouseX=100;
var mouseY=100;
var activeBlock=null;
var img = document.createElement("img");
var img2 = document.createElement("img");
img2.src = "HarfJarr_Empty.svg";
img.src="Ism_Empty.svg";
        
var ismy, jarr;
var connectedSound = new sound("click.mp3")

function sound(src) {
  this.sound = document.createElement("audio");
  this.sound.src = src;
  this.sound.setAttribute("preload", "auto");
  this.sound.setAttribute("controls", "none");
  this.sound.style.display = "none";
  document.body.appendChild(this.sound);
  this.play = function(){
    this.sound.play();
  }
  this.stop = function(){
    this.sound.pause();
  }
}
onmousemove = function(e){
        //Logging purposes
    //console.log("mouse location:", e.clientX, e.clientY);
    
    const rect = canvas.getBoundingClientRect()
    mouseX=e.clientX - rect.left;
    mouseY=e.clientY - rect.top;
  
}

function checkCanvasOverlap(r1) {

    r2 = {x:0,y:0,width:canvas.width, height:canvas.height}
    return (
        r1.x < r2.x + r2.width &&
        r1.x + r1.width > r2.x &&
        r1.y < r2.y + r2.height &&
        r1.y + r1.height > r2.y
    );
}

function checkBlockOverlap(r1,r2){
    return (
        r1.x < r2.x + r2.width &&
        r1.x + r1.width > r2.x &&
        r1.y < r2.y + r2.height &&
        r1.y + r1.height > r2.y
    );
}

class NahwBlock{
     constructor(word="شيء"){
        this.word = word;
        this.x= mouseX;
        this.y=mouseY;
        this.width = 120;
        this.height = 50;
        this.moving=false;
        this.img = img;
        this.rect = {x:this.x, y:this.y,width:this.width,height:this.height};
    }
    drawBlock(){
        if(this.moving == true ){
            this.x= mouseX-(this.width/2);
            this.y=mouseY-(this.height/2);
            
        }
    
        
        this.rect = {x:this.x, y:this.y,width:this.width,height:this.height}
        ctx.drawImage(this.img,this.x, this.y,this.width,this.height)
        
        this.addText()
        
    }
    addText(){
        ctx.font="40px Arial";
        ctx.fillText(this.word,this.x+20,this.y+40)
    }
    isMouseOver(){
    return (
        mouseX >= this.x &&
        mouseX <= this.x + this.width &&
        mouseY >= this.y &&
        mouseY <= this.y + this.height
    );
}

}
class Ism extends NahwBlock{
    constructor(word="البيت",g_status="r"){
        super(word)
        this.wordBase = this.word;
        this.g_status=g_status;
        this.x = 0;
        this.y = 0;
        this.connection = "none";
    }
    drawBlock(){
        
        if(this.g_status == "r")
        {
            this.word = " ُ"+this.wordBase;
        }
        else if(this.g_status == "n"){
            this.word = "َ"+this.wordBase;
        }
        else if(this.g_status == "j"){
            this.word = "ِ"+this.wordBase;
        }
        super.drawBlock();
    }
    
}

function detectAmil(ma3mool, amil,type="harfjarr"){
    if( checkBlockOverlap(ma3mool,amil) == true && (ma3mool.moving == false && amil.moving == false) && ma3mool.connection == "none"){
        if(type == "harfjarr"){
            ma3mool.g_status = "j";
      
          
            ma3mool.moving=false;
            ma3mool.x = amil.x-55;
            ma3mool.y=amil.y-10;
           
            connectedSound.play()
            ma3mool.connection = "majroor"
        }
    }
    else if( checkBlockOverlap(ma3mool,amil) == false && (ma3mool.moving == true || amil.moving == true) && ma3mool.connection != "none"){
        
        ma3mool.g_status = "r";
        ma3mool.connection = "none"

    }
    
}
class HarfJarr extends NahwBlock{
    constructor(word = "فِي"){
        super(word);
        this.img = img2;
        this.x = 0;
        this.y = 100;
    }
    addText(){
        ctx.font="40px Arial";
        ctx.fillText(this.word,this.x+70,this.y+40)
    }

}

function activeBlockSelection(){
    canvas.onmousedown = () => {

        // If something is already active, drop it
        if(activeBlock){
            activeBlock.moving = false;
            activeBlock = null;
            return;
        }

        // Otherwise try to pick something up
        if(ismy.isMouseOver()){
            activeBlock = ismy;
            ismy.moving = true;
            return;
        }

        if(jarr.isMouseOver()){
            activeBlock = jarr;
            jarr.moving = true;
            return;
        }
        
    };
}
function setup(){
    ismy = new Ism(word="الكتاب",g_status="r");
    jarr = new HarfJarr();
    
    activeBlockSelection();
}

function loop(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ismy.drawBlock();
    jarr.drawBlock();
    detectAmil(ismy,jarr);
    canvas.style.cursor = activeBlock!=null ? "pointer" : "default";
    requestAnimationFrame(loop);
}
setup();
loop();