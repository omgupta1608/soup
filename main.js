import "./style.css";
import Phaser from "phaser";

const sizes = {
  width: 650,
  height: 600,
};

class GameScene extends Phaser.Scene {
  constructor() {
    super("scene-game");
    this.player
    this.fridge
    this.fridgeZone
    this.nearFridge
    this.cursor
    this.cupboard
    this.cupboardZone
    this.nearCupboard

    this.orders = []

    // this.cupboard2
    this.playerSpeed = 250
    this.lastOrderTime = 0
  }

  preload() {
    this.load.image('floor', 'assets/floor.png');
    this.load.image('cupboard', 'assets/cupboard.png');
    this.load.image('fridge', 'assets/fridge.png');
    this.load.image('microwave', 'assets/microwave.png');
    this.load.image('chef', 'assets/chef.png');
    this.load.image('table', 'assets/table.png');
    this.load.image('order', 'assets/order.png');
  }

  // create() {
  //   this.add.image(0, 0, 'floor').setOrigin(0,0);
  //   this.player = this.physics.add.image(200, 300, 'chef').setOrigin(0,0);
  //   this.player.setImmovable(true)
  //   this.player.body.allowGravity = false
  //   this.player.setCollideWorldBounds(true)

  //   this.fridge = this.physics.add.image(580,0,'fridge').setOrigin(0,0)
  //   this.fridge.setImmovable(true)
  //   this.fridge.body.allowGravity = false

  //   this.physics.world.enable(this.player)
  //   this.physics.world.enable(this.fridge)
  //   this.physics.world.addCollider(this.player, this.fridge)

  //   this.cursor = this.input.keyboard.createCursorKeys()

  //   // objects
  //   this.add.image(0,0,'cupboard').setOrigin(0,0)
  //   this.add.image(100,0,'cupboard').setOrigin(0,0)

  //   this.add.image(0,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(90,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(180,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(270,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(360,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(450,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(540,sizes.height-100,'table').setOrigin(0,0)
  //   this.add.image(560,sizes.height-100,'table').setOrigin(0,0)

  // }

  create() {
    this.add.image(0, 0, 'floor').setOrigin(0, 0);

    // PLAYER (dynamic)
    this.player = this.physics.add.image(200, 300, 'chef')
      .setOrigin(0, 0)
      .setCollideWorldBounds(true);

    this.player.body.allowGravity = false;

    // STATIC OBJECTS GROUP
    this.obstacles = this.physics.add.staticGroup();

    // Fridge
    this.fridge = this.obstacles.create(580, 0, 'fridge').setOrigin(0, 0);
    this.fridge.body.setSize(150, 130)
    this.fridge.body.setOffset(30, 60);

    this.fridgeZone = this.add.zone(sizes.width - 50,0, null)
    this.physics.world.enable(this.fridgeZone);
    this.fridgeZone.body.setSize(120, 290)
    // this.fridgeZone.setOffset(30, 60)
    // this.fridgeZone.setVisible(false);
    this.fridgeZone.body.allowGravity = false;
    this.fridgeZone.body.setImmovable(true);
    this.physics.add.overlap(this.player, this.fridgeZone, () => {
      this.nearFridge = true;
    }, null, this);


    // Cupboards
    this.cupboard = this.obstacles.create(0, 0, 'cupboard').setOrigin(0, 0);
    this.cupboard.body.setSize(100, 80)
    this.cupboard.body.setOffset(6, 5);

    this.cupboardZone = this.add.zone(0, 0, null)
    this.physics.world.enable(this.cupboardZone);
    this.cupboardZone.body.setSize(180, 150)
    // this.cupboardZone.setOffset(6, 5)
    // this.cupboardZone.setVisible(false);
    this.cupboardZone.body.allowGravity = false;
    this.cupboardZone.body.setImmovable(true);
    this.physics.add.overlap(this.player, this.cupboardZone, () => {
      this.nearCupboard = true;
    }, null, this);

    // this.cupboard2 = this.obstacles.create(100, 0, 'cupboard').setOrigin(0, 0);
    // this.cupboard2.body.setSize(100,80)
    // this.cupboard2.body.setOffset(6, 5); 

    // Tables
    for (let x = 0; x <= 630; x += 90) {
      const a = this.obstacles.create(x, sizes.height - 100, 'table').setOrigin(0, 0);
      a.body.setSize(100, 80)
      a.body.setOffset(45, 60);
    }



    // orders

    this.time.addEvent({
      delay: 5000,
      loop: true,
      callback: this.generateOrder,
      callbackScope: this,
    })

    // COLLISION
    this.physics.add.collider(this.player, this.obstacles);

    this.cursor = this.input.keyboard.createCursorKeys();

  }

  generateOrder() {
    console.log("new order: ", this.orders)
    this.orders.push({
      "orderId": this.orders.length + 1,
      "orderValue": "SOUP"
    })

    let order = this.add.sprite(0, sizes.height - 150, 'order')
    order.setlab

  }

  update() {
    // this.generateOrder()

    const { left, right, up, down, space } = this.cursor;

    if (left.isDown) {
      this.player.setVelocityX(-this.playerSpeed)

    } else if (right.isDown) {
      this.player.setVelocityX(this.playerSpeed)
    } else if (up.isDown) {
      this.player.setVelocityY(-this.playerSpeed)
    } else if (down.isDown) {
      this.player.setVelocityY(this.playerSpeed)
    } else if (space.isDown) {
      // action
      console.log("action")
    } else {
      this.player.setVelocityX(0)
      this.player.setVelocityY(0)
    }

    if (this.nearFridge) {
      console.log('Open fridge');
    }

    if (this.nearCupboard) {
      console.log('Open cupboard');
    }

    this.nearFridge = false;
    this.nearCupboard = false;
  }

}

const config = {
  type: Phaser.WEBGL,
  width: sizes.width,
  height: sizes.height,
  canvas: gameCanvas,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 300 },
      debug: true,
    },
  },
  scene: [GameScene],
};

const game = new Phaser.Game(config);