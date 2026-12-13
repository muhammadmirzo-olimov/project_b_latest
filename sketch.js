let memories = [];
let totalMemories = 0;

let showSeven = false;
let sevenStartTime = 0;

function setup() {
  createCanvas(800, 600);
  colorMode(HSB, 360, 100, 100, 100);
  textFont("Georgia");
}

function draw() {
  background(220, 20, 8, 10);

  // Draw title
  noStroke();
  fill(0, 0, 100, 80);
  textAlign(CENTER);

  textSize(34);
  text("Echoes of Humanity", width / 2, 60);

  textSize(16);
  fill(0, 0, 100, 60);
  text("Move your mouse to create memories", width / 2, 90);

  textSize(14);
  text("Press C to forget everything", width / 2, 115);

  textAlign(LEFT);
  text("Memories Created: " + totalMemories, 20, height - 20);

  // Update memories
  for (let i = memories.length - 1; i >= 0; i--) {
    memories[i].update();
    memories[i].display();

    if (memories[i].finished()) {
      memories.splice(i, 1);
    }
  }
  // Draw giant number 7 for 10 seconds
if (showSeven) {

  // Stop after 10 seconds
  if (millis() - sevenStartTime > 10000) {
    showSeven = false;
  } else {

    push();

    textAlign(CENTER, CENTER);
    textSize(320);
    textStyle(BOLD);

    fill(0, 0, 100, 85);
    text("CR7", width / 2, height / 2);

    pop();
  }
}
}

function mouseMoved() {

  background(220, 20, 8, 10);

  for (let i = 0; i < 3; i++) {

    memories.push(new Memory(mouseX, mouseY));
    totalMemories++;

    // Trigger only once
    if (totalMemories >= 777 && !showSeven) {
      showSeven = true;
      sevenStartTime = millis();
    }

  }
}

function keyPressed() {
  if (key === 'c' || key === 'C') {
  memories = [];
  totalMemories = 0;

  showSeven = false;
  sevenStartTime = 0;

  background(220, 20, 8);

  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// =========================
// Memory Class
// =========================

class Memory {

  constructor(x, y) {

    this.position = createVector(
      x + random(-10, 10),
      y + random(-10, 10)
    );

    this.velocity = createVector(
      random(-0.6, 0.6),
      random(-1.5, -0.2)
    );

    this.size = random(8, 28);

    this.life = 100;

    this.hue = random(170, 260);

    this.rotation = random(TWO_PI);
    this.rotationSpeed = random(-0.02, 0.02);
  }

  update() {

    this.position.add(this.velocity);

    this.velocity.mult(0.995);

    this.life -= 0.6;

    this.rotation += this.rotationSpeed;
  }

  display() {

    push();

    translate(this.position.x, this.position.y);

    rotate(this.rotation);

    noStroke();

    fill(this.hue, 60, 100, this.life);

    ellipse(0, 0, this.size);

    fill(this.hue, 20, 100, this.life * 0.5);

    ellipse(0, 0, this.size * 1.8);

    pop();
  }

  finished() {
    return this.life <= 0;
  }

}
