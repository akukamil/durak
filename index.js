var M_WIDTH=800, M_HEIGHT=450,SERVER_TM=0;
var app ={stage:{},renderer:{}},assets={}, objects={}, state='',game_tick=0, game_id=0, connected = 1, hidden=0, game_platform='',hidden_state_start = 0,fbs,ROOM_NAME = '', pending_player='', opponent = {}, my_data={opp_id : ''},client_id, opp_data={}, some_process = {}, git_src = '', WIN = 1, DRAW = 0, LOSE = -1, NOSYNC = 2, MY_TURN = 1, OPP_TURN = 2, turn = 0,game_name='durak';
const MAX_NO_AUTH_RATING=1950;
const MAX_NO_REP_RATING=1900;
const MAX_NO_CONF_RATING=1950;
const COM_URL='https://akukamil.github.io/com'
const TM={s:0,ms:0}

my_log={
	log_arr:[],
	add(data){
		this.log_arr.push(data);
		if (this.log_arr.length>50)
			this.log_arr.shift();
	}

};

cards_styles={

	0:{
		symbols_asset:'cards_symbols0',
		shirt_asset:'cards_shirt0',
		bcg_asset:{h:'cards_bcg0',d:'cards_bcg0',s:'cards_bcg0',c:'cards_bcg0'},
		tint:{h:0xff0000,d:0xff0000,s:0x000000,c:0x000000},
		black_suits_tint:0x000000,
		red_suits_tint:0xff0000,
		elems_data:[
			{x:0,y:-22,size:70,alpha:0.7,visible:true,type:'val'},
			{x:0,y:27,size:70,alpha:0.7,visible:true,type:'suit'},
			{x:10,y:20,size:10,alpha:0.7,visible:false,type:'val'}
		]
	},
	1:{
		symbols_asset:'cards_symbols0',
		shirt_asset:'cards_shirt1',
		bcg_asset:{h:'cards_bcg0',d:'cards_bcg0',s:'cards_bcg0',c:'cards_bcg0'},
		tint:{h:0xff0000,d:0xff0000,s:0x000000,c:0x000000},
		elems_data:[
			{x:0,y:-22,size:70,alpha:0.7,visible:true,type:'val'},
			{x:0,y:27,size:70,alpha:0.7,visible:true,type:'suit'},
			{x:10,y:20,size:10,alpha:0.7,visible:false,type:'val'}
		]
	},
	2:{
		symbols_asset:'cards_symbols0',
		shirt_asset:'cards_shirt2',
		bcg_asset:{h:'cards_bcg2',d:'cards_bcg2',s:'cards_bcg2',c:'cards_bcg2'},
		tint:{h:0xff0000,d:0xff0000,s:0x000000,c:0x000000},
		elems_data:[
			{x:0,y:-22,size:70,alpha:0.7,visible:true,type:'val'},
			{x:0,y:27,size:70,alpha:0.7,visible:true,type:'suit'},
			{x:10,y:20,size:10,alpha:0.7,visible:false,type:'val'}
		]
	},
	3:{
		symbols_asset:'cards_symbols0',
		shirt_asset:'cards_shirt3',
		bcg_asset:{h:'cards_bcg2',d:'cards_bcg2',s:'cards_bcg2',c:'cards_bcg2'},
		tint:{h:0xff0000,d:0xff0000,s:0x000000,c:0x000000},
		elems_data:[
			{x:0,y:-22,size:70,alpha:0.7,visible:true,type:'val'},
			{x:0,y:27,size:70,alpha:0.7,visible:true,type:'suit'},
			{x:10,y:20,size:10,alpha:0.7,visible:false,type:'val'}
		]
	},
	4:{
		symbols_asset:'cards_symbols0',
		shirt_asset:'cards_shirt4',
		bcg_asset:{h:'cards_bcg2',d:'cards_bcg2',s:'cards_bcg2',c:'cards_bcg2'},
		tint:{h:0xff0000,d:0xff0000,s:0x000000,c:0x000000},
		elems_data:[
			{x:0,y:-22,size:70,alpha:0.7,visible:true,type:'val'},
			{x:0,y:27,size:70,alpha:0.7,visible:true,type:'suit'},
			{x:10,y:20,size:10,alpha:0.7,visible:false,type:'val'}
		]
	},
	5:{
		//спорт
		symbols_asset:'cards_symbols0',
		shirt_asset:'cards_shirt5',
		bcg_asset:{h:'cards_bcg5_2',d:'cards_bcg5_2',s:'cards_bcg5_1',c:'cards_bcg5_1'},
		tint:{h:0xF2F2F2,d:0xF2F2F2,s:0x000000,c:0x000000},
		elems_data:[
			{x:-21,y:36,size:41,alpha:0.6,visible:true,type:'val'},
			{x:4,y:-25,size:75,alpha:0.6,visible:true,type:'suit'},
			{x:10,y:20,size:10,alpha:0.7,visible:false,type:'val'}
		]

	},
	6:{
		//неон
		symbols_asset:'cards_symbols4',
		shirt_asset:'cards_shirt6',
		bcg_asset:{h:'cards_bcg6_2',d:'cards_bcg6_2',s:'cards_bcg6_1',c:'cards_bcg6_1'},
		tint:{h:0xFFC000,d:0xFFC000,s:0xBDD7EE,c:0xBDD7EE},
		elems_data:[
			{x:-13,y:30,size:60,alpha:0.8,visible:true,type:'val'},
			{x:5,y:-23,size:72,alpha:0.8,visible:true,type:'suit'},
			{x:22,y:37,size:37.8,alpha:1,visible:false,type:'val'}
		]
	},
	7:{
		//4 цвета
		symbols_asset:'cards_symbols1',
		shirt_asset:'cards_shirt7',
		bcg_asset:{h:'cards_bcg7',d:'cards_bcg7',s:'cards_bcg7',c:'cards_bcg7'},
		tint:{h:0xFFFFFF,d:0xFFFF00,s:0xF2AA84,c:0x61CBF4},
		elems_data:[
			{x:-18,y:-35,size:40,alpha:0.9,visible:true,type:'val'},
			{x:0,y:0,size:55,alpha:0.9,visible:true,type:'suit'},
			{x:18,y:37,size:40,alpha:0.9,visible:true,type:'val'}
		]
	},
	8:{
		//земля космос
		symbols_asset:'cards_symbols2',
		shirt_asset:'cards_shirt8',
		bcg_asset:{h:'cards_bcg8_1',d:'cards_bcg8_1',s:'cards_bcg8_2',c:'cards_bcg8_2'},
		tint:{h:0xffbbbb,d:0xffbbbb,s:0xbbbbff,c:0xbbbbff},
		elems_data:[
			{x:-15,y:-30,size:50,alpha:1,visible:true,type:'val'},
			{x:5,y:20,size:67,alpha:1,visible:true,type:'suit'},
			{x:22,y:37,size:37.8,alpha:1,visible:false,type:'val'}
		]
	},
	9:{
		symbols_asset:'cards_symbols3',
		shirt_asset:'cards_shirt9',
		bcg_asset:{h:'cards_bcg9_1',d:'cards_bcg9_1',s:'cards_bcg9_2',c:'cards_bcg9_2'},
		tint:{h:0xffffff,d:0xffffff,s:0xffffff,c:0xffffff},
		elems_data:[
			{x:-22,y:-37,size:37.8,alpha:1,visible:true,type:'val'},
			{x:0,y:0,size:67,alpha:1,visible:true,type:'suit'},
			{x:22,y:37,size:37.8,alpha:1,visible:true,type:'val'}
		]
	},

}

fbs_once=async function(path){
	let info=await fbs.ref(path).get();
	return info.val();
}

fbsOnceTimeout = async function (path, timeoutMs = 3000) {
	
	let timer;

	try {
		const info = await Promise.race([
			fbs.ref(path).get(),
			new Promise(resolve => {
				timer = setTimeout(() => resolve('FBS_TIMEOUT'), timeoutMs);
			})
		]);

		return info === 'FBS_TIMEOUT' ? info : info.val();
	} finally {
		clearTimeout(timer);
	}
};

class player_mini_card_class extends PIXI.Container {

	constructor(x,y,id) {
		super();
		this.visible=false;
		this.id=id;
		this.uid=0;
		this.type = 'single';
		this.x=x;
		this.y=y;

		this.bcg=new PIXI.Sprite(assets.mini_player_card);
		this.bcg.width=200;
		this.bcg.height=90;
		this.bcg.interactive=true;
		this.bcg.buttonMode=true;
		this.bcg.pointerdown=function(){lobby.card_down(id)};

		this.table_rating_hl=new PIXI.Sprite(assets.table_rating_hl);
		this.table_rating_hl.width=200;
		this.table_rating_hl.height=90;

		this.avatar=new PIXI.Graphics();
		this.avatar.x=16;
		this.avatar.y=16;
		this.avatar.w=this.avatar.h=58.2;

		this.avatar_frame=new PIXI.Sprite(assets.chat_avatar_frame_img);
		this.avatar_frame.x=16-11.64;
		this.avatar_frame.y=16-11.64;
		this.avatar_frame.width=this.avatar_frame.height=81.48;

		this.name="";
		this.name_text=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 23,align: 'center'});
		this.name_text.anchor.set(1,0);
		this.name_text.x=180;
		this.name_text.y=20;
		this.name_text.tint=0xffffff;

		this.rating=0;
		this.rating_text=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 30,align: 'center'});
		this.rating_text.tint=0xffff00;
		this.rating_text.anchor.set(1,0.5);
		this.rating_text.x=180;
		this.rating_text.y=60;
		this.rating_text.tint=0xffff00;

		//аватар первого игрока
		this.avatar1=new PIXI.Graphics();
		this.avatar1.x=19;
		this.avatar1.y=16;
		this.avatar1.w=this.avatar1.h=58.2;

		this.avatar1_frame=new PIXI.Sprite(assets.chat_avatar_frame_img);
		this.avatar1_frame.x=this.avatar1.x-11.64;
		this.avatar1_frame.y=this.avatar1.y-11.64;
		this.avatar1_frame.width=this.avatar1_frame.height=81.48;



		//аватар второго игрока
		this.avatar2=new PIXI.Graphics();
		this.avatar2.x=121;
		this.avatar2.y=16;
		this.avatar2.w=this.avatar2.h=58.2;

		this.avatar2_frame=new PIXI.Sprite(assets.chat_avatar_frame_img);
		this.avatar2_frame.x=this.avatar2.x-11.64;
		this.avatar2_frame.y=this.avatar2.y-11.64;
		this.avatar2_frame.width=this.avatar2_frame.height=81.48;


		this.rating_text1=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 24,align: 'center'});
		this.rating_text1.tint=0xffff00;
		this.rating_text1.anchor.set(0.5,0);
		this.rating_text1.x=48.1;
		this.rating_text1.y=56;

		this.rating_text2=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 24,align: 'center'});
		this.rating_text2.tint=0xffff00;
		this.rating_text2.anchor.set(0.5,0);
		this.rating_text2.x=150.1;
		this.rating_text2.y=56;

		this.t_country=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 25,align: 'center'});
		this.t_country.tint=0xffff00;
		this.t_country.anchor.set(1,0.5);
		this.t_country.x=100;
		this.t_country.y=60;
		this.t_country.tint=0xaaaa99;

		this.name1="";
		this.name2="";

		this.addChild(this.bcg,this.avatar,this.avatar_frame,this.avatar1, this.avatar1_frame, this.avatar2,this.avatar2_frame,this.rating_text,this.table_rating_hl,this.rating_text1,this.rating_text2, this.name_text,this.t_country);
	}

}

class lb_player_card_class extends PIXI.Container{

	constructor(x,y,place) {
		super();

		this.bcgFrame=new PIXI.Sprite(assets.lbCardFrame)
		this.bcgFrame.interactive=true
		this.bcgFrame.pointerover=function(){this.tint=0x55ffff}
		this.bcgFrame.pointerout=function(){this.tint=0xffffff}
		const t=this
		this.bcgFrame.pointerdown=()=>{
			anim3.add(t,{x:[t.x, t.x+5,'shake']},true,0.15);
		}
		this.bcgFrame.width = 390
		this.bcgFrame.height = 80

		this.place=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 25,align: 'center'})
		this.place.tint=0xffffff
		this.place.x=38
		this.place.y=40
		this.place.anchor.set(0.5,0.5)

		this.avatar=new PIXI.Graphics()
		this.avatar.x=50
		this.avatar.y=14
		this.avatar.w=this.avatar.h=54
		this.avatar.width=this.avatar.height=54	
		

		this.name=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 22,align: 'center'})
		this.name.tint=0xccffff
		this.name.x=115
		this.name.y=30

		this.rating=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 30,align: 'center'})
		this.rating.x=315
		this.rating.tint=0xFFFF00
		this.rating.y=25
		
		this.alpha=0.8

		this.addChild(this.avatar, this.bcgFrame,this.place, this.name, this.rating)
	}


}

class playing_cards_class extends PIXI.Container {

	constructor(id) {

		super();
		this.id=id;
		this.value = Math.floor(id%9);
		this.visible = false;

		this.trump_hl = new PIXI.Sprite(assets.trump_hl);
		this.trump_hl.visible = false;
		this.trump_hl.anchor.set(0.5,0.5);
		this.trump_hl.width=110;
		this.trump_hl.height=140


		this.bcg = new PIXI.Sprite(assets.cards_bcg0);
		this.bcg.anchor.set(0.5,0.5);
		this.interactive = true;
		this.buttonMode = true;
		this.pointerdown = function(){table.card_down(this)};


		//значение карты
		this.suit = ['h','d','s','c','h','h','h','h'][Math.floor(id/9)];
		this.val = ['6','7','8','9','10','J','Q','K','T'][id%9];

		//элементы фронта
		this.elem=[];
		for (let i=0;i<3;i++){
			this.elem[i]=new PIXI.Sprite();
			this.elem[i].anchor.set(0.5,0.5);
		}

		//this.scale_xy=0.3;
		this.addChild( this.bcg, this.trump_hl, ...this.elem);
	}

	set(suit, value) {
		this.suit = suit;
		this.val=value.toString();
	}

	set_shirt (style_id) {
		const style=style_id === 0 ? cards_styles[0] : cards_styles[style_id || my_data.cards_style_id];
		this.elem.forEach(e=>e.visible=false);
		this.bcg.texture = assets[style.shirt_asset||'cards_bcg0'];
	}

	unshirt (style_id) {

		const style=style_id === 0 ? cards_styles[0] : cards_styles[style_id || my_data.cards_style_id];
		for (let i=0;i<3;i++){
			const e=this.elem[i];
			const e_data=style.elems_data[i];
			e.visible=e_data.visible;
			e.alpha=e_data.alpha;
			e.x=e_data.x;
			e.y=e_data.y;
			e.angle=e_data.angle||0;
			e.width=e.height=e_data.size;
			if (e_data.type==='val')
				e.texture=assets[style.symbols_asset][this.val]
			else
				e.texture=assets[style.symbols_asset][this.suit]
		}

		const tint=style.tint[this.suit];
		this.elem.forEach(e=>e.tint=tint);
		this.bcg.texture = assets[style.bcg_asset[this.suit]];
	}


}

class chat_record_class extends PIXI.Container {

	constructor() {

		super();

		this.tm=0;
		this.uid='';



		this.avatar = new PIXI.Graphics();
		this.avatar.w=50;
		this.avatar.h=50;
		this.avatar.x=30;
		this.avatar.y=13;

		this.avatar_bcg = new PIXI.Sprite(assets.chat_avatar_bcg_img);
		this.avatar_bcg.width=70;
		this.avatar_bcg.height=70;
		this.avatar_bcg.x=this.avatar.x-10;
		this.avatar_bcg.y=this.avatar.y-10;
		this.avatar_bcg.interactive=true;
		this.avatar_bcg.pointerdown=()=>chat.avatar_down(this);

		this.avatar_frame = new PIXI.Sprite(assets.chat_avatar_frame_img);
		this.avatar_frame.width=70;
		this.avatar_frame.height=70;
		this.avatar_frame.x=this.avatar.x-10;
		this.avatar_frame.y=this.avatar.y-10;

		this.name = new PIXI.BitmapText('Имя Фамил', {fontName: 'bahnschrift48s',fontSize: 17});
		this.name.anchor.set(0,0.5);
		this.name.x=this.avatar.x+72;
		this.name.y=this.avatar.y-1;
		this.name.tint=0xFBE5D6;

		this.gif=new PIXI.Sprite();
		this.gif.x=this.avatar.x+65;
		this.gif.y=22;

		this.gif_bcg=new PIXI.Graphics();
		this.gif_bcg.beginFill(0x111111)
		this.gif_bcg.drawRect(0,0,1,1);
		this.gif_bcg.x=this.gif.x+3;
		this.gif_bcg.y=this.gif.y+3;
		this.gif_bcg.alpha=0.5;



		this.msg_bcg = new PIXI.NineSlicePlane(assets.msg_bcg,50,18,50,28);
		//this.msg_bcg.width=160;
		//this.msg_bcg.height=65;
		this.msg_bcg.scale_xy=0.66666;
		this.msg_bcg.x=this.avatar.x+45;
		this.msg_bcg.y=this.avatar.y+2;

		this.msg = new PIXI.BitmapText('Имя Фамил', {fontName: 'bahnschrift48s',fontSize: 19,lineSpacing:45,align: 'left'});
		this.msg.x=this.avatar.x+75;
		this.msg.y=this.avatar.y+30;
		this.msg.maxWidth=450;
		this.msg.anchor.set(0,0.5);
		this.msg.tint = 0xffffff;

		this.msg_tm = new PIXI.BitmapText('28.11.22 12:31', {fontName: 'bahnschrift48s',fontSize: 15});
		this.msg_tm.tint=0x999999;
		this.msg_tm.anchor.set(1,0);

		this.visible = false;
		this.addChild(this.msg_bcg,this.gif_bcg,this.gif,this.avatar_bcg,this.avatar,this.avatar_frame,this.name,this.msg,this.msg_tm);

	}

	nameToColor(name) {
		  // Create a hash from the name
		  let hash = hf.hash(name)

		  // Generate a color from the hash
		  let color = ((hash >> 24) & 0xFF).toString(16) +
					  ((hash >> 16) & 0xFF).toString(16) +
					  ((hash >> 8) & 0xFF).toString(16) +
					  (hash & 0xFF).toString(16);

		  // Ensure the color is 6 characters long
		  color = ('000000' + color).slice(-6);

		  // Convert the hex color to an RGB value
		  let r = parseInt(color.slice(0, 2), 16);
		  let g = parseInt(color.slice(2, 4), 16);
		  let b = parseInt(color.slice(4, 6), 16);

		  // Ensure the color is bright enough for a black background
		  // by normalizing the brightness.
		  if ((r * 0.299 + g * 0.587 + b * 0.114) < 128) {
			r = Math.min(r + 128, 255);
			g = Math.min(g + 128, 255);
			b = Math.min(b + 128, 255);
		  }

		  return (r << 16) + (g << 8) + b;
	}

	update_avatar(uid, tar_sprite) {

		//определяем pic_url
		const pdata=players_cache.get_pdata(uid)
		if(pdata)
			tar_sprite.set_texture(pdata.texture)
		else
			players_cache.update(uid,{source:'chat'})
	}

	async set(msg_data) {

		//получаем pic_url из фб
		this.avatar.set_texture(PIXI.Texture.WHITE);

		if (msg_data.uid==='admin'){
			this.msg_bcg.tint=0x55ff55;
			this.avatar.set_texture(assets.pc_icon);
		}else{
			this.msg_bcg.tint=0xffffff;
			this.update_avatar(msg_data.uid, this.avatar);
		}

		this.uid=msg_data.uid;
		this.tm=msg_data.tm;

		this.name.set2(msg_data.name,150);
		this.name.tint=this.nameToColor(msg_data.name);
		this.msg_tm.text = new Date(msg_data.tm).toLocaleString();
		
		this.visible = true;

		if (msg_data.gif_id){

			const base_t=await gif_sel.load_gif(`${COM_URL}/gifs/${msg_data.gif_id}.mp4`)

			if (!base_t) {
				console.log(`Не получилось загрузить гифку ${msg_data.gif_id}`)
				this.visible=false;
				return 0;
			}

			base_t.resource.source.play()
			base_t.resource.source.loop=true
			
			this.msg.text=''

			this.gif.texture=PIXI.Texture.from(base_t)
			this.gif.visible=true
			const aspect_ratio=base_t.width/base_t.height
			this.gif.height=90
			this.gif.width=this.gif.height*aspect_ratio
			this.msg_bcg.visible=false
			this.msg.visible=false
			this.msg_tm.anchor.set(0,0)
			this.msg_tm.y=this.gif.height+9
			this.msg_tm.x=this.gif.width+102

			this.gif_bcg.visible=true
			this.gif_bcg.height=this.gif.height
			this.gif_bcg.width=	this.gif.width
			return this.gif.height+30

		}else{

			this.gif_bcg.visible=false;
			this.gif.visible=false;
			this.msg_bcg.visible=true;
			this.msg.visible=true;

			this.msg.text=msg_data.msg;
			
			//бэкграунд сообщения в зависимости от длины
			const msg_bcg_width=Math.max(this.msg.width,100)+100;
			this.msg_bcg.width=msg_bcg_width*1.5;

			if (msg_bcg_width>300){
				this.msg_tm.anchor.set(1,0);
				this.msg_tm.y=this.avatar.y+55;
				this.msg_tm.x=msg_bcg_width+55;
			}else{
				this.msg_tm.anchor.set(0,0);
				this.msg_tm.y=this.avatar.y+37;
				this.msg_tm.x=msg_bcg_width+62;
			}

			return 70;
		}
	}

}

class feedback_record_class extends PIXI.Container {

	constructor() {

		super();
		this.text=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 19,align: 'left',lineSpacing:38})
		this.text.maxWidth=290
		this.text.tint=0xFFFF00

		this.name_text=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 19,align: 'left'})
		this.name_text.tint=0xFFFFFF


		this.addChild(this.text,this.name_text)
	}

	set(fb){		
	
		//метка что отзывов нет
		if (fb.nofb){
			this.text.visible=false
			this.name_text.text='Нет отзывов'
			this.name_text.tint=0x558899
			return
		}
		
		let sender_name = fb.name || 'Неизв.'
		if (sender_name.length > 10) sender_name = sender_name.substring(0, 10)
				
		this.text.visible=true
		this.text.text=sender_name+': '+fb.f
		
		this.name_text.tint=0xFFFFFF
		this.name_text.text=sender_name+':'

	}
}

class gChatMsgClass extends PIXI.Container {

	constructor() {

		super();
		this.text=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 21,align: 'left',lineSpacing:42})
		this.text.maxWidth=500
		this.text.tint=0xFFFF00

		this.name_text=new PIXI.BitmapText('', {fontName: 'bahnschrift48s',fontSize: 21,align: 'left'})
		this.name_text.tint=0xFFFFFF
		this.tm=0

		this.addChild(this.text,this.name_text)
	}

	set(params){		
		
		let sender_name = params.name || 'Неизв.'
		if (sender_name.length > 10) sender_name = sender_name.substring(0, 10)
						
		this.text.tint=params.textTint
		this.text.text=sender_name+': '+params.text
		
		this.name_text.tint=params.nameTint
		this.name_text.text=sender_name+':'

	}
}

gChat={

	chatOut:1,
	chatIn:1,
	curBottomY:0,
	
	init(){
		
		this.chatOut=1
		this.chatIn=1
		this.curBottomY=0
		objects.gChatWriteBtn.alpha=1
		objects.gChatTurnOffBtn.alpha=1
		objects.gChatMsgsCont.y=objects.gChatMsgsCont.sy
		objects.gChatMsgs.forEach(m=>m.visible=false)
		
	},
	
	activate(){
		
		anim3.add(objects.gChatCont,{y:[450, objects.gChatCont.sy,'linear']},true,0.1);
		
	},
	
	async writeBtnDown(){
				
		if (anim3.any_on()){
			sound.play('locked')
			return
		}
		
		if (my_data.blocked){
			this.serviceMsg('Вы не можете писать в чат, так как вы находитесь в черном списке');			
			sound.play('locked');
			return;				
		}
				
		if (!this.chatOut){
			this.serviceMsg('Соперник отключил чат');			
			sound.play('locked');
			return;				
		}	
				
		sound.play('click')
				
		anim3.add(objects.gChatWriteBtn,{scale_xy:[0.666, 0.6,'ease2back']},true,0.1);
				
		const msg=await keyboard.read();
		if (msg){
			fbs.ref('inbox/'+opp_data.uid).set({sender:my_data.uid,tm:Date.now(),chat:msg});
			this.outMsg(msg)			
		};	
		
	},
	
	processChatMsg(msg){
				
		sound.play('chatMsg')
		this.incMsg(msg)
		
		//notification
		if (!objects.gChatCont.visible) objects.gChatNewMsg.visible=true
			
	},
	
	noChatCommand(){	
	
		this.chatOut=0;
		this.serviceMsg('Соперник отключил чат!')
		objects.gChatWriteBtn.alpha=0.3;

		//notification
		if (!objects.gChatCont.visible) objects.gChatNewMsg.visible=true

	},
	
	turnOffInc(){
		
		if (!this.chatIn) return

		if (my_data.blocked){
			gChat.serviceMsg('Эта опция недоступна, так как вы находитесь в черном списке')		
			sound.play('locked')
			return
		}
		
		
		this.chatIn=0		
		objects.gChatTurnOffBtn.alpha=0.3
		fbs.ref('inbox/'+opp_data.uid).set({sender:my_data.uid,noChat:1,tm:Date.now()});
		gChat.serviceMsg('Вы отключили чат!')
	},
	
	incMsg(text){
		
		this.addMsg({name:opp_data.name,text,nameTint:0xFFFF00,textTint:0xC2F1C8})
		
	},
	
	outMsg(text){
		
		sound.play('chatMsg')
		this.addMsg({name:my_data.name,text,nameTint:0xFFFF00,textTint:0xFFFFFF})
		
	},
	
	serviceMsg(text){
		
		sound.play('chatMsg')
		this.addMsg({name:'Admin: ',text,nameTint:0xffff99,textTint:0x99ff99})
		
	},
			
	closeBtnDown(){
		
		if (anim3.any_on()){
			sound.play('locked')
			return
		}
		sound.play('close')
		this.close()
		
	},
	
	async close(){
		
		
		anim3.add(objects.gChatCont,{y:[, 450,'linear']},false,0.1);
		
	},
	
	getMsgHolder() {
				
		const freeMessage = objects.gChatMsgs.find(m => !m.visible);
		if (freeMessage) return freeMessage;
		
		let oldestMsg={tm:Infinity}
		
		for (const msg of objects.gChatMsgs)			
			if (msg.tm<oldestMsg.tm)
				oldestMsg=msg
		return oldestMsg

	},
	
	addMsg(params={name:'',text:'',nameTint:0xffffff,textTint:0xffffff}){		
		
		//take old or invisible message
		const numOfVisMsgs=objects.gChatMsgs.filter(m=>m.visible).length
		const msgHolder=this.getMsgHolder()
				
		msgHolder.set(params)
		msgHolder.visible=true
		msgHolder.tm=Date.now()
		msgHolder.y=this.curBottomY
			
		this.curBottomY+=(msgHolder.height+5)		
		
		const overflow=objects.gChatMsgsCont.y+this.curBottomY-240
		if (overflow>0){
			const tarY=objects.gChatMsgsCont.y-overflow
			anim3.add(objects.gChatMsgsCont,{y:[, tarY,'linear']}, true, 0.1);			
		}	
	}
	
	
}

chat={

	on:0,
	last_record_end : 0,
	drag : false,
	data:[],
	touch_y:0,
	drag_chat:false,
	drag_sx:0,
	drag_sy:-999,
	recent_msg:[],
	moderation_mode:0,
	block_next_click:0,
	kill_next_click:0,
	delete_message_mode:0,
	games_to_chat:200,
	games_to_gif:1000,
	energy_to_gif:150,
	payments:0,
	processing:0,

	activate() {

		this.on=1;
		anim3.add(objects.chat_cont, {alpha: [0, 1, 'linear']}, true, 0.1);
		
		objects.chat_enter_btn.alpha=my_data.games>=this.games_to_chat?1:0.25
		objects.chat_gif_btn.alpha=my_data.games>=this.games_to_gif?1:0.25

		objects.bcg.interactive=true;
		objects.bcg.pointermove=this.pointer_move.bind(this);
		objects.bcg.pointerdown=this.pointer_down.bind(this);
		objects.bcg.pointerup=this.pointer_up.bind(this);
		objects.bcg.pointerupoutside=this.pointer_up.bind(this);

		if(my_data.blocked)
			objects.chat_enter_btn.texture=assets.chat_blocked_img;
		else
			objects.chat_enter_btn.texture=assets.chat_enter_img;

		objects.chat_rules.text='Правила чата!\n1. Будьте вежливы: Общайтесь с другими игроками с уважением. Избегайте угроз, грубых выражений, оскорблений, конфликтов.\n2. Отправлять сообщения в чат могут игроки сыгравшие более 200 онлайн партий.\n3. За нарушение правил игрок может попасть в черный список.'
		if(my_data.blocked) objects.chat_rules.text='Вы не можете писать в чат, так как вы находитесь в черном списке';

		//вопроизводитим гифки
		objects.chat_records.forEach(r=>{
			if(r.visible&&r.gif.visible)
				r.gif.texture.baseTexture.resource.source.play();
		})

		this.shift(-2000);	
		
	},

	new_message(data){

		console.log('new_data',data);

	},

	async init(){

		this.last_record_end = 0;
		objects.chat_msg_cont.y = objects.chat_msg_cont.sy;

		for(let rec of objects.chat_records) {
			rec.visible = false;
			rec.msg_id = -1;
			rec.tm=0;
		}

		this.init_yandex_payments()

		//загружаем чат
		const chat_data=await my_ws.get('chat',25)

		await this.chat_load(chat_data);

		//подписываемся на новые сообщения
		my_ws.ss_child_added('chat',chat.chat_updated.bind(chat))

		console.log('Чат загружен!')
		
		this.checkPurchases()
	},

	init_yandex_payments(){

		if (game_platform!=='YANDEX') return;

		if(this.payments) return;

		ysdk.getPayments({signed:true}).then(_payments => {
			chat.payments = _payments;
		}).catch(err => {})

	},

	gif_btn_down(){
		
		if (anim3.any_on()) {
			sound.play('locked');
			return
		}
		
		if (my_data.games<this.games_to_gif){
			const left_to_play=this.games_to_gif-my_data.games
			pmsg.add({t:`Только для игроков сыгравших более ${this.games_to_gif} игр.\nОсталось сыграть: ${left_to_play}`,snd:'locked'})
			return
		}
		
		if (my_data.energy<this.energy_to_gif){
			const left_to_play=this.energy_to_gif-my_data.energy
			pmsg.add({t:`Только для игроков набравших более ${this.energy_to_gif} молний.\nОсталось набрать: ${left_to_play}`,snd:'locked'})
			return
		}
		
		if (!SERVER_TM) {
			pmsg.add({t:'Недотупно',snd:'locked'})
			return
		}
		gif_sel.activate()
	},

	get_oldest_index () {

		let oldest = {tm:9671801786406 ,visible:true};
		for(let rec of objects.chat_records)
			if (rec.tm < oldest.tm)
				oldest = rec;
		return oldest.index;

	},

	get_oldest_or_free_msg () {

		//проверяем пустые записи чата
		for(let rec of objects.chat_records)
			if (!rec.visible)
				return rec;

		//если пустых нет то выбираем самое старое
		let oldest = {tm:9671801786406};
		for(let rec of objects.chat_records)
			if (rec.visible===true && rec.tm < oldest.tm)
				oldest = rec;
		return oldest;

	},

	async block_player(uid){

		fbs.ref('blocked/'+uid).set(Date.now());
		fbs.ref('inbox/'+uid).set({message:'CHAT_BLOCK',tm:Date.now()});
		const name=await fbs_once(`players/${uid}/name`);
		const msg=`Игрок ${name} занесен в черный список.`;
		my_ws.socket.send(JSON.stringify({cmd:'push',path:'chat',val:{uid:'admin',name:'Админ',msg,tm:'TMS'}}));

		//увеличиваем количество блокировок
		fbs.ref('players/'+uid+'/block_num').transaction(val=> {return (val || 0) + 1});

	},

	async chat_load(data) {

		if (!data) return;

		//превращаем в массив
		data = Object.keys(data).map((key) => data[key]);

		//сортируем сообщения от старых к новым
		data.sort(function(a, b) {	return a.tm - b.tm;});

		//покаываем несколько последних сообщений
		for (let c of data)
			await this.chat_updated(c,true);
	},

	async chat_updated(data, first_load) {

		//console.log('chat_updated:',JSON.stringify(data).length);
		if(data===undefined||!data.name||!data.uid) return

		//ждем пока процессинг пройдет
		for (let i=0;i<10;i++){
			if (this.processing)
				await new Promise(resolve => setTimeout(resolve, 250));
			else
				break;
		}
		if (this.processing) return;

		this.processing=1;

		//выбираем номер сообщения
		const new_rec=this.get_oldest_or_free_msg();
		const y_shift=await new_rec.set(data);
		new_rec.y=this.last_record_end;

		this.last_record_end += y_shift;

		if (!first_load)
			lobby.inst_message(data);

		//смещаем на одно сообщение (если чат не видим то без твина)
		if (objects.chat_cont.visible)
			await anim3.add(objects.chat_msg_cont, {y: [objects.chat_msg_cont.y, objects.chat_msg_cont.y-y_shift, 'linear']}, true, 0.05);
		else
			objects.chat_msg_cont.y-=y_shift

		this.processing=0;

	},

	cache_updated(uid,pdata){

		//if (!this.on) return
		for(let rec of objects.chat_records)
			if (rec.visible&&rec.uid===uid)
				rec.avatar.set_texture(pdata.texture)
	},

	avatar_down(player_data){

		if (player_data.uid==='admin')
			return;

		if (this.moderation_mode){
			console.log(player_data.index,player_data.uid,player_data.name.text,player_data.msg.text);
			fbs_once('players/'+player_data.uid+'/games').then((data)=>{
				console.log('сыграно игр: ',data)
			})
		}

		if (this.block_next_click){
			this.block_player(player_data.uid);
			console.log('Игрок заблокирован: ',player_data.uid);
			this.block_next_click=0;
		}

		if (this.kill_next_click){
			fbs.ref('inbox/'+player_data.uid).set({message:'CLIEND_ID',tm:Date.now(),client_id:999999});
			console.log('Игрок убит: ',player_data.uid);
			this.kill_next_click=0;
		}


		if(this.moderation_mode||this.block_next_click||this.kill_next_click||this.delete_message_mode) return;

		if (objects.chat_keyboard_cont.visible)
			keyboard.response_message(player_data.uid,player_data.name.text);
		else
			lobby.show_invite_dlg_from_chat(player_data.uid);


	},

	get_abs_top_bottom(){

		let top_y=999999;
		let bot_y=-999999
		for(let rec of objects.chat_records){
			if (rec.visible===true){
				const cur_abs_top=objects.chat_msg_cont.y+rec.y;
				const cur_abs_bot=objects.chat_msg_cont.y+rec.y+rec.height;
				if (cur_abs_top<top_y) top_y=cur_abs_top;
				if (cur_abs_bot>bot_y) bot_y=cur_abs_bot;
			}
		}

		return [top_y,bot_y];

	},

	back_btn_down(){

		if (anim3.any_on()===true) {
			sound.play('locked');
			return
		};

		sound.play('close');
		this.close();
		lobby.activate();

	},

	pointer_move(e){

		if (!this.drag_chat) return;
		const mx = e.data.global.x/app.stage.scale.x;
		const my = e.data.global.y/app.stage.scale.y;

		const dy=my-this.drag_sy;
		this.drag_sy=my;

		this.shift(dy);

	},

	pointer_down(e){

		const px=e.data.global.x/app.stage.scale.x;
		this.drag_sy=e.data.global.y/app.stage.scale.y;

		this.drag_chat=true;
		objects.chat_cont.by=objects.chat_cont.y;

	},

	pointer_up(){

		this.drag_chat=false;

	},

	shift(dy) {

		const [top_y,bot_y]=this.get_abs_top_bottom();

		//проверяем движение чата вверх
		if (dy<0){
			const new_bottom=bot_y+dy;
			const overlap=435-new_bottom;
			if (new_bottom<435) dy+=overlap;
		}

		//проверяем движение чата вниз
		if (dy>0){
			const new_top=top_y+dy;
			if (new_top>50)
				return;
		}

		objects.chat_msg_cont.y+=dy;

	},

	wheel_event(delta) {

		this.shift(-delta*30)

	},

	async write_btn_down(){

		if (anim3.any_on()) {
			sound.play('locked')
			return
		};

		if (my_data.games<this.games_to_chat){
			const left_to_play=this.games_to_chat-my_data.games
			pmsg.add({t:`Только для игроков сыгравших более ${this.games_to_chat} игр.\nОсталось сыграть: ${left_to_play}`,snd:'locked'})
			return
		}

		//оплата разблокировки чата
		if (my_data.blocked){

			let block_num=await fbs_once('players/'+my_data.uid+'/block_num');
			block_num=block_num||1;
			block_num=Math.min(9,block_num);
			const item_id='unblock'+block_num
			
			if(game_platform==='YANDEX'){				
				
				this.payments.purchase({id:item_id}).then(purchase => {
					this.unblock_chat(block_num)
					chat.payments.consumePurchase(purchase.purchaseToken)
					my_ws.safe_send({cmd:'logToFile',file:'payments',data:{game_name,uid:my_data.uid,name:my_data.name,item_id}})
				}).catch(err => {
					pmsg.add({t:'Ошибка при покупке!'});
				})
			}

			if (game_platform==='VK') {

				vkBridge.send('VKWebAppShowOrderBox', {type:'item',item:item_id}).then(data =>{
					this.unblock_chat(block_num)
					my_ws.safe_send({cmd:'logToFile',file:'payments',data:{game_name,uid:my_data.uid,name:my_data.name,item_id}});
				}).catch((err) => {
					pmsg.add({t:'Ошибка при покупке!'});
				});

			};

			return;
		}


		sound.play('click');

		//убираем метки старых сообщений
		const cur_dt=Date.now();
		this.recent_msg = this.recent_msg.filter(d =>cur_dt-d<60000);

		if (this.recent_msg.length>3){
			pmsg.add({t:'Подождите 1 минуту'})
			return;
		}

		//добавляем отметку о сообщении
		this.recent_msg.push(Date.now());

		//пишем сообщение в чат и отправляем его
		const msg = await keyboard.read(70);
		if (msg)
			my_ws.safe_send({cmd:'push',path:'chat',val:{uid:my_data.uid,name:my_data.name,msg,tm:'TMS'}})
	},

	async checkPurchases(){
	
		if (game_platform!=='YANDEX') return
		
		const pendingPurchases=await this.payments.getPurchases()
		if (pendingPurchases.length){
			
			this.unblock_chat()
			
			for (const purchase of pendingPurchases){
				this.payments.consumePurchase(purchase.purchaseToken)			
			}			
		}		

	},

	unblock_chat(){
		objects.chat_rules.text='Правила чата!\n1. Будьте вежливы: Общайтесь с другими игроками с уважением. Избегайте угроз, грубых выражений, оскорблений, конфликтов.\n2. Отправлять сообщения в чат могут игроки сыгравшие более 200 онлайн партий.\n3. За нарушение правил игрок может попасть в черный список.'
		objects.chat_enter_btn.texture=assets.chat_enter_img;
		fbs.ref('blocked/'+my_data.uid).remove();
		my_data.blocked=0;
		pmsg.add({t:'Вы разблокировали чат'});
		sound.play('mini_dialog');
	},

	close() {

		this.on=0;
		anim3.add(objects.chat_cont,{alpha:[1, 0,'linear']}, false, 0.1);
		if (objects.chat_keyboard_cont.visible)	keyboard.close()
		if (objects.gif_sel_cont.visible) gif_sel.close()	

	}

}

dialog={

	vk_invite:0,
	vk_share:0,

	show(type){


		objects.dialog_no.pointerdown=function(){};
		objects.dialog_ok.pointerdown=function(){};

		if(type==='ad_break'){
			anim3.add(objects.dialog_cont,{alpha:[0, 1,'linear']},true,0.4);
			objects.dialog_card.texture=assets.ad_break_img;
			objects.dialog_no.visible=false;
			objects.dialog_ok.visible=false;
			setTimeout(function(){dialog.close()},3000);
			return new Promise(resolver=>{
				objects.dialog_card.resolver=resolver;
			})

		}

		if(type==='share'){
			this.vk_share=1;
			anim3.add(objects.dialog_cont,{alpha:[0, 1,'linear']},true,0.4);
			objects.dialog_card.texture=assets.share_img;
			objects.dialog_card.resolver=function(){};
			objects.dialog_no.visible=true;
			objects.dialog_ok.visible=true;

			objects.dialog_ok.pointerdown=function(){
				if(anim3.any_on())return;

				my_data.vk_share=Date.now();
				fbs.ref("players/"+my_data.uid+"/vk_share").set(my_data.vk_share);
				dialog.close();
				sound.play('click');
				vkBridge.send('VKWebAppShowWallPostBox', { message: 'Я играю в Дурака и мне нравится!',attachments: 'https://vk.com/app51395017_39099558'})
				objects.dialog_card.resolver();

			};
			objects.dialog_no.pointerdown=function(){
				if(anim3.any_on())return;
				objects.dialog_no.visible=false;
				objects.dialog_ok.visible=false;
				objects.dialog_card.texture=assets.thanks_img;
				dialog.close_delayed();
				sound.play('click');


			};
			return new Promise(resolver=>{
				objects.dialog_card.resolver=resolver;
			})
		}

		if(type==='invite_friends'){
			this.vk_invite=1;
			anim3.add(objects.dialog_cont,{alpha:[0, 1,'linear']},true,0.4);
			objects.dialog_card.texture=assets.invite_friends_img;
			objects.dialog_card.resolver=function(){};
			objects.dialog_no.visible=true;
			objects.dialog_ok.visible=true;

			objects.dialog_ok.pointerdown=function(){
				if(anim3.any_on())return;

				my_data.vk_invite=Date.now();
				fbs.ref("players/"+my_data.uid+"/vk_invite").set(my_data.vk_invite);
				dialog.close();
				sound.play('click');
				vkBridge.send('VKWebAppShowInviteBox');
				objects.dialog_card.resolver();

			};
			objects.dialog_no.pointerdown=function(){
				if(anim3.any_on())return;
				objects.dialog_no.visible=false;
				objects.dialog_ok.visible=false;
				objects.dialog_card.texture=assets.thanks_img;
				dialog.close_delayed();
				sound.play('click');

			};
			return new Promise(resolver=>{
				objects.dialog_card.resolver=resolver;
			})
		}


	},

	close(){
		if(objects.dialog_card.resolver && typeof objects.dialog_card.resolver === 'function')
			objects.dialog_card.resolver();
		anim3.add(objects.dialog_cont,{alpha:[1, 0,'linear']},false,0.3);

	},

	close_delayed(){

		setTimeout(function(){objects.dialog_card.resolver();dialog.close()},2000);

	}

}

class deck_class {

	constructor(type) {

		//массив карт
		this.cards = [];
		this.size = 0;
		this.type = type;

	}

	* get_random_num (seed) {

		let value = seed;
		while(true) {
			value = value * 16807 % 2147483647
			yield value;
		}

	}

	init_big (shuffle_seed) {

		let context = this;
		let generator = this.get_random_num(shuffle_seed);

		objects.pcards.forEach (c => {
			c.rnum = generator.next().value;
			c.trump_hl.visible = false;
			context.push(c);
		});

	}

	push (card) {

		//добавляем карту в колоду
		if (this.type === 'my' || this.type === 'opp')
			card.visible = true;

		if (this.type === 'opp')
			card.set_shirt();

		if (this.type === 'my')
			card.unshirt();

		this.cards.push(card);
		this.size++;
	}

	pop (card) {

		if (this.size === 0)
			alert('Колода пустая!!! 246')

		//если карта не указана возвращаем последнюю в колоде
		if (card === undefined) {
			this.size--;
			return this.cards.pop();
		}

		//получаем айди карты
		let card_id = card.id;

		//возвращаем ее по айди
		return this.pop_by_id(card_id);

	}

	pop_by_id (card_id) {

		if (this.size === 0)
			alert('Колода пустая!!! 265')

		//убираем карту из колоды и возвращаем ее

		let index = this.cards.findIndex(x => x.id === card_id);
		if (index === -1) {
			alert('Не нашли индекс в колоде!!!' + card_id)
			throw Error()
		}

		this.size--;
		return this.cards.splice(index, 1)[0];

	}

	include_card (card) {

		if (this.cards.find( c => c.id === card.id) === undefined)
			return false;

		return true;
	}

	include_value (value) {

		if (this.cards.find( c => c.value === value) === undefined)
			return false;

		return true;

	}

	make_empty () {

		this.cards = [];
		this.size = 0;

	}

	shuffle () {

		this.cards = this.cards.sort(function(a, b) {return a.rnum - b.rnum});

	}

	get_last_card () {


		if (this.size === 0)
			alert('get_last_card - нету карт!!!')

		return this.cards[this.size - 1];

	}

	get_last_card_pos_x () {


		if (this.size === 0)	return 340;
		return this.cards[this.size - 1].x;

	}

	get_first_card () {

		return this.cards[0];

	}

	organize () {

		if (this.size === 0) return;

		//положение карт по вертикали
		let tar_y = this.type === 'my' ? 400 : 50;

		let tar_card_width = 73.5;
		let interval = 73.5;

		if (this.size < 11) {
			tar_card_width = 73.5;
			interval = 68;
		}

		if (this.size >= 11 && this.size < 15) {
			tar_card_width = 65;
			interval = 53;
		}

		if (this.size >= 15 && this.size < 23) {
			tar_card_width = 45;
			interval = 35;
		}

		if (this.size >= 23) {
			tar_card_width = 35;
			interval = 28;
		}

		if (this.size >= 25) {
			tar_card_width = 35;
			interval = 22;
		}

		let tar_card_scale = tar_card_width / 105;

		this.cards.forEach(c=> c.scale_xy = tar_card_scale);

		//сортируем карты по возрастанию для удобства работы с ними
		this.cards.sort(function(a, b) {return a.id - b.id});

		//let card_width = this.cards[0].width * 0.8;
		let deck_width = tar_card_width * this.size;
		let deck_start = 0;

		if (this.size === 1) deck_start = 400;

		if (this.size > 1) {
			deck_width = interval * (this.size);
			deck_start = 400 - deck_width / 2 + tar_card_width / 2;
		}

		this.cards.forEach((c,i)=> {
			if (this.type === 'my' && c.suit === table.trump.suit)
				c.trump_hl.visible = true;
			c.y = tar_y;
			let tar_x = deck_start + i * interval;
			anim3.add(c,{x:[c.x, tar_x,'easeInOutCubic']}, true, 0.25);
		})

	}

}

confirm_dialog = {

	p_resolve : 0,

	show(msg) {

		if (objects.confirm_cont.visible === true) {
			sound.play('locked')
			return;
		}

		sound.play("confirm_dialog");

		objects.confirm_msg.text=msg;

		anim3.add(objects.confirm_cont,{y:[450,objects.confirm_cont.sy,'easeOutBack']}, true, 0.6);

		return new Promise(function(resolve, reject){
			confirm_dialog.p_resolve = resolve;
		});
	},

	button_down(res) {

		if (objects.confirm_cont.ready===false)
			return;

		sound.play('click')

		this.close();
		this.p_resolve(res);

	},

	close() {

		anim3.add(objects.confirm_cont,{y:[objects.confirm_cont.sy,450,'easeInBack']}, false, 0.4);

	}

}

anim3={

	c1: 1.70158,
	c2: 1.70158 * 1.525,
	c3: 1.70158 + 1,
	c4: (2 * Math.PI) / 3,
	c5: (2 * Math.PI) / 4.5,
	empty_spr : {x:0,visible:false,ready:true, alpha:0},

	slots: new Array(50).fill().map(u => ({obj:{},on:0,block:true,params_num:0,p_resolve:0,progress:0,vis_on_end:false,tm:0,params:new Array(10).fill().map(u => ({param:'x',s:0,f:0,d:0,func:this.linear}))})),

	any_on() {

		for (let s of this.slots)
			if (s.on&&s.block)
				return true
		return false;
	},

	wait(seconds){
		return this.add(this.empty_spr,{x:[0,1,'linear']}, false, seconds);
	},

	linear(x) {
		return x
	},

	kill_anim(obj) {

		for (let i=0;i<this.slots.length;i++){
			const slot=this.slots[i];
			if (slot.on&&slot.obj===obj){
				this.finish_slot(slot)
				slot.p_resolve(2)
			}
		}
	},
	
	finish_all_slots(){		
		for (let i=0;i<this.slots.length;i++){
			const slot=this.slots[i];
			if (slot.on){
				this.finish_slot(slot)
				slot.p_resolve(3)
			}
		}
	},

	easeBridge(x){

		if(x<0.1)
			return x*10;
		if(x>0.9)
			return (1-x)*10;
		return 1
	},

	easeOutBack(x) {
		return 1 + this.c3 * Math.pow(x - 1, 3) + this.c1 * Math.pow(x - 1, 2);
	},

	easeOutElastic(x) {
		return x === 0
			? 0
			: x === 1
			? 1
			: Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * this.c4) + 1;
	},

	easeOutSine(x) {
		return Math.sin( x * Math.PI * 0.5);
	},

	easeOutQuart(x){
		return 1 - Math.pow(1 - x, 4);
	},

	easeOutCubic(x) {
		return 1 - Math.pow(1 - x, 3);
	},

	easeTwiceBlink(x){

		if(x<0.333)
			return 1;
		if(x>0.666)
			return 1;
		return 0
	},

	flick(x){

		return Math.abs(Math.sin(x*6.5*3.141593));

	},

	easeInBack(x) {
		return this.c3 * x * x * x - this.c1 * x * x;
	},

	easeInQuad(x) {
		return x * x;
	},

	easeOutBounce(x) {
		const n1 = 7.5625;
		const d1 = 2.75;

		if (x < 1 / d1) {
			return n1 * x * x;
		} else if (x < 2 / d1) {
			return n1 * (x -= 1.5 / d1) * x + 0.75;
		} else if (x < 2.5 / d1) {
			return n1 * (x -= 2.25 / d1) * x + 0.9375;
		} else {
			return n1 * (x -= 2.625 / d1) * x + 0.984375;
		}
	},

	easeInCubic(x) {
		return x * x * x;
	},

	ease3peaks(x){

		if (x < 0.16666) {
			return x / 0.16666;
		} else if (x < 0.33326) {
			return 1-(x - 0.16666) / 0.16666;
		} else if (x < 0.49986) {
			return (x - 0.3326) / 0.16666;
		} else if (x < 0.66646) {
			return 1-(x - 0.49986) / 0.16666;
		} else if (x < 0.83306) {
			return (x - 0.6649) / 0.16666;
		} else if (x >= 0.83306) {
			return 1-(x - 0.83306) / 0.16666;
		}
	},

	ease2back(x) {
		return Math.sin(x*Math.PI);
	},

	easeInOutCubic(x) {

		return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
	},

	easeInOutBack(x) {

		return x < 0.5
		  ? (Math.pow(2 * x, 2) * ((this.c2 + 1) * 2 * x - this.c2)) / 2
		  : (Math.pow(2 * x - 2, 2) * ((this.c2 + 1) * (x * 2 - 2) + this.c2) + 2) / 2;
	},

	shake(x) {

		return Math.sin(x*2 * Math.PI);


	},

	add (obj, inp_params, vis_on_end, time, block) {

		//если уже идет анимация данного спрайта то отменяем ее
		anim3.kill_anim(obj)
		
		if(document.hidden){
			this.finish_obj(obj,inp_params,vis_on_end)
			return Promise.resolve(1)
		}
		

		let found=false;
		//ищем свободный слот для анимации
		for (let i = 0; i < this.slots.length; i++) {

			const slot=this.slots[i];
			if (slot.on) continue;

			found=true;

			obj.visible = true
			obj.ready = false

			//заносим базовые параметры слота
			slot.on=1;
			slot.params_num=Object.keys(inp_params).length;
			slot.obj=obj;
			slot.vis_on_end=vis_on_end;
			slot.block=block===undefined;
			slot.t1=TM.s
			slot.t=time

			//добавляем дельту к параметрам и устанавливаем начальное положение
			let ind=0;
			for (const param in inp_params) {

				const s=inp_params[param][0]??obj[param];
				let f=inp_params[param][1];
				const d=f-s;


				//для возвратных функцие конечное значение равно начальному что в конце правильные значения присвоить
				const func_name=inp_params[param][2];
				const func=anim3[func_name].bind(anim3);
				if (func_name === 'ease2back'||func_name==='shake') f=s;

				slot.params[ind].param=param;
				slot.params[ind].s=s;
				slot.params[ind].f=f;
				slot.params[ind].d=d;
				slot.params[ind].func=func;
				ind++;

				//фиксируем начальное значение параметра
				obj[param]=s;
			}

			return new Promise(resolve=>{
				slot.p_resolve = resolve;
			});
		}

		console.log("Кончились слоты анимации");
		this.finish_obj(obj,inp_params,vis_on_end)



	},
	
	finish_obj(obj,params,vis_on_end){
		
		//сразу записываем конечные параметры объекта
		for (const param in params)
			obj[param]=params[param][1]
		obj.ready=true		
		obj.visible=vis_on_end		
		if(!vis_on_end) obj.alpha=1	
	},
	
	finish_slot(slot){
		
		//заносим конечные параметры
		for (let i=0;i<slot.params_num;i++){
			const param=slot.params[i].param;
			const f=slot.params[i].f;
			slot.obj[param]=f;
		}
		
		slot.on = 0
		slot.obj.ready=true
		slot.obj.visible=slot.vis_on_end;
		if(!slot.vis_on_end) slot.obj.alpha=1;
	},

	process () {

		for (let i = 0; i < this.slots.length; i++) {
			const slot=this.slots[i];
			const obj=slot.obj;
			if (slot.on) {

				const progress=(TM.s-slot.t1)/slot.t

				for (let i=0;i<slot.params_num;i++){

					const param_data=slot.params[i]
					const param=param_data.param
					const s=param_data.s
					const d=param_data.d
					const func=param_data.func
					slot.obj[param]=s+d*func(progress)
				}

				//если анимация завершилась то удаляем слот
				if (progress>=0.999) {
					this.finish_slot(slot)
					slot.p_resolve(1)
				}
			}
		}
	}
}

sound={

	on : 1,

	play(snd_res,is_loop) {

		if (!this.on||document.hidden)
			return;

		if (!assets[snd_res])
			return;

		assets[snd_res].play({loop:is_loop||false});

	},

	play_delayed (snd_res, delay) {

		if (!this.on||document.hidden)
			return;

		if (!assets[snd_res])
			return;

		setTimeout(function(){assets[snd_res].play()}, delay);


	},

	switch(){

		if (this.on){
			this.on=0;
			objects.pref_info.text='Звуки отключены';

		} else{
			this.on=1;
			objects.pref_info.text='Звуки включены';
		}
		anim3.add(objects.pref_info,{alpha:[0,1,'easeBridge']}, false, 3,false);

	}

}

pmsg={

	promise_resolve :0,

	async add({t='text', timeout=3000,snd='message',online=0}={}) {

		if (this.promise_resolve!==0)
			this.promise_resolve("forced")
		
		//воспроизводим звук
		sound.play(snd);

		objects.pmsg_text.text=t
		const anim_res=await anim3.add(objects.pmsg_cont,{x:[-200,objects.pmsg_cont.sx,'easeOutBack']}, true, 0.25);

		if (anim_res===2) return
		
		const res = await new Promise(res => {
			pmsg.promise_resolve = res;
			setTimeout(res, timeout)
		})

		if (res==="forced") return

		anim3.add(objects.pmsg_cont,{x:[objects.pmsg_cont.sx, -200,'easeInBack']}, false, 0.25);
	},
	
	clicked() {
		pmsg.promise_resolve()
	}

}

big_msg={

	p_resolve : 0,

	show(params) {

		objects.big_msg_t1.text=params.t1||''
		objects.big_msg_t2.text=params.t2||''
		objects.big_msg_t3.text=params.t3||''

		objects.big_msg_fb_btn.visible = (!my_data.blocked)&&params.fb&&(my_data.games>=200)
		anim3.add(objects.big_msg_cont,{y:[-180,objects.big_msg_cont.sy,'easeOutBack']}, true, 0.6);
		
		this.show_bonus_anim(objects.big_msg_lights,params.energy_bonus||0)
		this.show_bonus_anim(objects.big_msg_crystals,params.crystals_bonus||0)

		return new Promise(function(resolve, reject){
			big_msg.p_resolve = resolve;
		});

	},
	
	show_bonus_anim(text_obj,tar_val){
		
		if (tar_val===0){
			text_obj.text=0			
			return
		}
		
		const interval_time=(tar_val*52+948)/tar_val
		
		let lights=0
		const t=setInterval(()=>{
			lights++
			text_obj.text='+'+lights
			if (lights===tar_val)
				clearInterval(t)
		},interval_time)	
		
	},

	async fb_btn_down() {

		if (objects.big_msg_cont.ready===false) {
			sound.play('locked');
			return;
		}

		anim3.add(objects.big_msg_cont,{y:[objects.big_msg_cont.sy,450,'easeInBack']}, false, 0.4);

		//пишем отзыв и отправляем его
		const fb = await keyboard.read();
		if (fb.length>0) {			
			my_ws.safe_send({cmd:'push',path:'fb/'+opp_data.uid,val:{uid:my_data.uid.substring(0,7),name:my_data.name,f:fb,tm:'TMS'}})
		}
		this.p_resolve('close');

	},

	async close() {

		if (anim3.any_on()){
			sound.play('locked')
			return;			
		}

		sound.play('click');
		await anim3.add(objects.big_msg_cont,{y:[objects.big_msg_cont.y,-300,'easeInBack']}, false, 0.4);
		this.p_resolve("close");
	}

}

mp_game={

	name : 'online',
	start_time : 0,
	disconnect_time : 0,
	move_time_left : 0,
	move_time_start:0,
	time_for_move:0,
	me_conf_play : 0,
	opp_conf_play : 0,
	timer_id : 0,
	timer_prv_time:0,
	made_moves: 0,
	my_role : '',
	write_fb_timer:0,
	check_connection_timer:0,
	NO_RATING_GAME:0,
	no_rating_msg_timer:0,
	last_opps:[],
	unique_opps:[],
	blind_game_flag:0,
	
	calc_new_rating(old_rating, game_result) {

		if (game_result === NOSYNC)	return old_rating;

		const Ea = 1 / (1 + Math.pow(10, ((opp_data.rating-my_data.rating)/400)));
		const Sa = (game_result + 1) / 2;
		return Math.round(my_data.rating + 16 * (Sa - Ea));

	},

	async activate(role, seed, blind) {

		my_log.log_arr=[]
		my_log.add({e:'start',seed:seed||'noseed',stm:SERVER_TM||'nostm',tm:Date.now()})
		this.my_role = role;

		objects.bcg.texture=assets.gameBcg;
		opponent = this;

		//если открыт лидерборд то закрываем его
		if (objects.lbCont.visible===true)
			lb.close();

		//если открыт чат то закрываем его
		if (objects.chat_cont.visible===true)
			chat.close();
		
		//игра в слепую
		this.blind_game_flag=blind?1:0

		//возможность чата
		gChat.init()
		objects.gChatNewMsg.visible=false
		
		//инициируем стол
		//seed=301329
		table.init(role, seed)

		//заполняем и показываем карточки
		this.update_opp_card()
		this.update_my_card()
		
		//показыаем карточки
		anim3.add(objects.my_card_cont,{x:[-100,objects.my_card_cont.sx,'easeOutBack']}, true, 0.6);
		anim3.add(objects.opp_card_cont,{x:[900,objects.opp_card_cont.sx,'easeOutBack']}, true, 0.6)				
		
		objects.gameBtnsCont.visible = true;

		//сколько сделано ходов
		this.made_moves = 0;

		//пока еще никто не подтвердил игру
		this.me_conf_play = 0;
		this.opp_conf_play = 0;


		//счетчик времени таймер
		this.timer_prv_time=Date.now();
		this.timer_id = setTimeout(function(){mp_game.timer_tick()}, 1000);
		objects.timer_text.tint=0xffffff;
		objects.timer_cont.visible = true;
		this.reset_timer(role === 'master' ? MY_TURN : OPP_TURN, 12);

		//фиксируем врему начала игры для статистики
		this.start_time = Date.now();
		
		//фиксируем рейтинг соперника из кэша
		const player_data=players_cache[opp_data.uid]
		opp_data.rating=player_data.rating||my_data.rating
		opp_data.name=player_data.name
		
		//сколько игрок играл с этим соперником
		const prv_plays=this.count_in_arr(this.last_opps,opp_data.uid);
		this.NO_RATING_GAME=(prv_plays>6&&my_data.rating>MAX_NO_REP_RATING)?1:0;
		if (this.NO_RATING_GAME)
			this.no_rating_msg_timer=setTimeout(()=>{pmsg.add({t:'Выбирайте разных соперников для получения и подтверждения рейтинга'})},5000);

		//вычиcляем рейтинг при проигрыше и устанавливаем его в базу он потом изменится
		const lose_rating = my_data.rating-20
		if (lose_rating >100 && lose_rating<9999)
			fbs.ref('players/'+my_data.uid+'/rating').set(lose_rating);

		//clear timeouts
		fbs.ref(`timeouts/${game_id}`).remove()

		//устанавливаем локальный и удаленный статус
		state_setter.trySet({state:'p'});

		opponent = this;

	},
	
	update_my_card(){
		
		objects.my_avatar.texture=players_cache[my_data.uid].texture
		objects.my_card_name.set2(my_data.name,160)
		objects.my_card_rating.text=my_data.rating
		
	},
	
	update_opp_card(){
		
		const pdata=players_cache[opp_data.uid]
		objects.opp_avatar.texture=pdata.texture
		objects.opp_card_name.set2(pdata.name,160)
		objects.opp_card_rating.text=pdata.rating
		
	},

	async get_safe_gid(){
				
		for (let i=0;i<100;i++){
			
			const gid=irnd(1,999)
			const board_tm=await fbs_once('opp_timeouts/'+gid)
			if (!board_tm || SERVER_TM-board_tm>300_000)
				return gid
		}	
		
		return irnd(1000,2000)
	},

	send_move (data) {
		
		my_log.add({e:'send_move',data,tm:Date.now()})

		if (data.message !== 'TOSS')
			this.reset_timer(OPP_TURN);

		this.me_conf_play = 1;

		this.made_moves++;


		//отправляем ход онайлн сопернику (с таймаутом)
		clearTimeout(this.write_fb_timer);
		this.write_fb_timer=setTimeout(function(){mp_game.stop('my_no_connection');}, 8000);
		const write_start=Date.now();
		fbs.ref('inbox/'+opp_data.uid).set(data).then(()=>{
			clearTimeout(this.write_fb_timer);
		});

	},

	read_last_opps(){
		
		//последние соперники
		this.last_opps=safe_ls(game_name+'_lo') || []
				
		//уникальные соперники
		this.unique_opps=safe_ls(game_name+'_uo') || []

	},

	update_last_opps(opp_id){

		//уникальные соперники
		if (!this.unique_opps.includes(opp_id)){
			this.unique_opps.push(opp_id)
			if (this.unique_opps.length > 35)
				this.unique_opps = this.unique_opps.slice(-35)
			safe_ls(game_name+'_uo', this.unique_opps)
		}

		//просто последние соперники
		this.last_opps.push(opp_id);
        if (this.last_opps.length > 20)
            this.last_opps = this.last_opps.slice(-20)
		safe_ls(game_name+'_lo', this.last_opps)

	},

	check_connection(){
		
		//проверяем работает ли связь
		clearTimeout(this.check_connection_timer);
		this.check_connection_timer=setTimeout(function(){mp_game.stop('my_no_connection')}, 4000);
		fbs_once('tm').then(()=>{
			clearTimeout(this.check_connection_timer);
		});	
		
	},

	chatBtnDown(){
				
		if (objects.gChatCont.visible){
			sound.play('locked');
			return;				
		}
		
		sound.play('click')
		anim3.add(objects.gChatBtn,{scale_xy:[0.666, 0.6,'ease2back']},true,0.1);
		
		objects.gChatNewMsg.visible=false
		gChat.activate()
		
		
	},

	timer_tick () {

		//проверка таймера
		const cur_time=Date.now();
		if (cur_time-this.timer_prv_time>3000||cur_time<this.timer_prv_time){
			my_log.add({e:'timer_error'})
			this.stop('timer_error');
			//fbs.ref('TIMER_ERRORS').push({uid:my_data.uid,cur_time,start_time:this.start_time,prv_time:this.timer_prv_time,h:window.location.href})
			return;
		}
		this.timer_prv_time=cur_time;

		//определяем сколько времени прошло
		this.move_time_left=this.time_for_move-~~((cur_time-this.move_time_start)*0.001);

		if (this.move_time_left < 0 && turn === MY_TURN)	{

			if (this.me_conf_play||this.blind_game_flag)
				this.stop('my_timeout');
			else
				this.stop('my_no_sync');

			return;
		}

		if (this.move_time_left < -5 && turn === OPP_TURN) {

			if (this.opp_conf_play === 1)
				this.stop('opp_timeout');
			else
				this.stop('opp_no_sync');
			return;
		}
		
		//проверка читинга у рейтинговых игроков
		if (my_data.rating>1850&&turn===OPP_TURN){
			if ([20,15,10,5,0].includes(this.move_time_left)){
				//my_log.add({e:'0left',tm:Date.now()})
				if (this.move_time_left===0)
					this.forced_inbox_check()
				this.check_connection()
			}			
		}


		/*if (connected === 0 && turn === OPP_TURN) {
			this.disconnect_time ++;
			if (this.disconnect_time > 5) {
				this.stop('my_no_connection');
				return;
			}
		}*/

		//подсвечиваем красным если осталость мало времени
		if (this.move_time_left === 5) {
			my_log.add({e:'5left',tm:Date.now()})
			objects.timer_text.tint=0xff0000;
			sound.play('clock');
		}

		//обновляем текст на экране
		objects.timer_text.text="0:"+this.move_time_left;

		//следующая секунда
		this.timer_id = setTimeout(function(){mp_game.timer_tick()}, 1000);
	},

	count_in_arr(arr,elem){

		let count = 0;
		for (let i = 0; i < arr.length; i++)
			if (arr[i] === elem) count++;
		return count;

	},
	
	reset_timer(t,time) {

		//обовляем время разъединения
		this.disconnect_time = 0;
		turn = t;
		//перезапускаем таймер хода
		this.move_time_start=Date.now();
		this.time_for_move=this.move_time_left = time||35;
		objects.timer_text.text="0:"+this.move_time_left;
		objects.timer_text.tint=0xffffff;

		if (turn === MY_TURN)
			objects.timer_cont.x = 0;
		else
			objects.timer_cont.x = 680;

	},

	async forced_inbox_check(game_id,opp_name){


		const opp_inbox_data=await fbs_once('inbox/'+opp_data.uid)
		const my_inbox_data=await fbs_once('inbox/'+my_data.uid)
		
		my_log.add({e:'opp_inbox',d:opp_inbox_data||'noinbox'})
		my_log.add({e:'my_inbox',d:my_inbox_data||'noinbox'})


	},

	async stop(result) {
		
		//защита от двойных стопов
		if (table.state==='stop') return

		table.state = 'stop'
		let energy_bonus=0
		let crystals_bonus=0
				
		//check and claim timeout wins
		if (result==='opp_timeout'){
			const check=await fbsOnceTimeout(`timeouts/${game_id}`,2000)
			if (check){
				result='my_cheat'
			}else{
				fbs.ref(`timeouts/${game_id}`).set(1)
			}			
		}

		const res_array = [
			['my_win',WIN , ['Вы выиграли!\n','You win!\nOpponent out of time']],
			['opp_win',LOSE, ['Вы проиграли!\n','You lose!\nYou out of time']],
			['draw' ,DRAW, ['Ничья','Draw!']],
			['my_cheat' ,LOSE, ['Эта игра уже была завершена','Draw!']],
			['timer_error' ,LOSE, ['Ошибка таймера!','Timer error!']],
			['my_timeout',LOSE, ['Вы проиграли!\nУ вас закончилось время','You lose!\nYou out of time']],
			['opp_timeout',WIN , ['Вы выиграли!\nУ соперника закончилось время','You win!\nOpponent out of time']],
			['my_giveup' ,LOSE, ['Вы сдались!','You gave up!']],
			['opp_giveup' ,WIN , ['Вы выиграли!\nСоперник сдался','You win!\nOpponent gave up!']],
			['my_no_sync',NOSYNC , ['Похоже вы не захотели начинать игру.','It looks like you did not want to start the game']],
			['opp_no_sync',NOSYNC , ['Похоже соперник не смог начать игру.','It looks like the opponent could not start the game']],
			['my_no_connection',LOSE , ['Потеряна связь!\nИспользуйте надежное интернет соединение.','Lost connection!\nUse a reliable internet connection']]
		];

		clearTimeout(this.timer_id)
		clearTimeout(this.no_rating_msg_timer)

		const result_row = res_array.find(p => p[0] === result)
		const result_str = result_row[0]
		const result_number = result_row[1]
		const result_info = result_row[2][0]

		//определяем новый рейтинг и сообщения
		let auth_msg='';
		const old_rating = my_data.rating;
		my_data.rating = this.calc_new_rating(my_data.rating, result_number);
		let NO_AUTH_NO_RATING=0;
		if (my_data.rating>MAX_NO_AUTH_RATING&&!my_data.auth_mode){
			my_data.rating=MAX_NO_AUTH_RATING;
			NO_AUTH_NO_RATING=1;
			auth_msg=`Рейтинг более ${MAX_NO_AUTH_RATING} не доступен игрокам без авторизации(((`;
		}
		if (this.NO_RATING_GAME&&my_data.rating>old_rating) {
			my_data.rating=old_rating;
			auth_msg='Выбирайте разных соперников для получения рейтинга';
		}

		//записываем рейтинг в базу
		fbs.ref('players/'+my_data.uid+'/rating').set(my_data.rating)


		if (result==='opp_timeout'&&my_data.rating>1800){
			my_log.add({e:'opp_timeout',time_left:this.move_time_left||'notime',stm:SERVER_TM||'nostm',tm:Date.now()})
			//fbs.ref('BAD_CASE/'+my_data.uid+'/'+game_id).set(my_log.log_arr)
		}

		//обновляем даные на карточке
		objects.my_card_rating.text=my_data.rating

		//если диалоги еще открыты
		if (objects.stickers_cont.visible===true) stickers.hide_panel()

		//если диалоги еще открыты
		if (objects.confirm_cont.visible===true) confirm_dialog.close()
		
		//штраф за неигру
		if (this.blind_game_flag&&result==='my_timeout'){			
			safe_ls('durak_bg_stop',Date.now()+120*60*1000)
		}

		//убираем элементы
		objects.timer_cont.visible = false
		objects.gameBtnsCont.visible = false

		//воспроизводим звук
		if (result_number === DRAW || result_number === LOSE || result_number === NOSYNC )
			sound.play('lose')
		else
			sound.play('win')

		//если игра результативна то записываем дополнительные данные
		if (result_number === DRAW || result_number === LOSE || result_number === WIN) {

			//увеличиваем количество игр
			my_data.games++
			fbs.ref('players/'+my_data.uid+'/games').set(my_data.games)
			
			//записываем и проверяем инфу о последних играх в LC
			if (!this.unique_opps.includes(opp_data.uid)) energy_bonus+=15			
			this.update_last_opps(opp_data.uid)
			
			//если это слепая игра
			if (this.blind_game_flag){
				energy_bonus+=10
				crystals_bonus+=10
			}
			
			//восстанавливаем кристаллы за заход в зону подтверждения
			if (my_data.rating>MAX_NO_CONF_RATING&&old_rating<=MAX_NO_CONF_RATING)
				crystals_bonus=120-my_data.crystals
						
			//бонус за игру и выигрыш
			result_number===WIN?energy_bonus+=5:energy_bonus+=3
			
			//записываем дату последней игры
			//if(!this.NO_RATING_GAME)
			//	fbs.ref('players/'+my_data.uid+'/last_game_tm').set(firebase.database.ServerValue.TIMESTAMP)
		
			//контрольные концовки логируем на виртуальной машине
			if (my_data.rating>1800 || opp_data.rating>1800){
				const duration = Math.floor((Date.now() - this.start_time)*0.001);
				const data={uid:my_data.uid,p1:objects.my_card_name.text,p2:objects.opp_card_name.text, f:result_str,d:duration,bg:this.blind_game_flag, r: [old_rating,my_data.rating],gid:game_id,cid:client_id,tm:'TMS'}
				my_ws.safe_send({cmd:'log',logger:`${game_name}_games`,data});
			}
			
			//утверждаем бонусы
			pref.change_crystals(crystals_bonus)
			pref.change_energy(energy_bonus)

		}

		await big_msg.show({t1:result_info, t2:'Рейтинг'+`: ${old_rating} > ${my_data.rating}`,t3:auth_msg, fb:true,energy_bonus,crystals_bonus})
		state_setter.trySet({state:'o'});
		this.close();
		main_menu.activate();

	},

	stickersBtnDown(){
		
		if (anim3.any_on()||objects.stickers_cont.visible||objects.big_msg_cont.visible || state!=="p"){
			sound.play('locked');
			return;				
		}	
		
		sound.play('click')
		anim3.add(objects.stickersBtn,{scale_xy:[0.666, 0.6,'ease2back']},true,0.1);
		
		stickers.show_panel()
		
	},

	async giveupBtnDown() {

		if (Date.now()-this.start_time<20000) {
			pmsg.add({t:'Нельзя сдаваться в начале игры'})
			return;
		}

		anim3.add(objects.giveupBtn,{scale_xy:[0.666, 0.6,'ease2back']},true,0.1);

		let res = await confirm_dialog.show('Сдаетесь?')

		if (res !== 'ok') return;

		//заканчиваем игру поражением
		this.stop('my_giveup')

		//отправляем сопернику что мы сдались
		fbs.ref('inbox/'+opp_data.uid).set({sender:my_data.uid,message:'GIVEUP',tm:Date.now()});

	},

	close() {

		table.close();
		anim3.add(objects.my_card_cont,{x:[objects.my_card_cont.x, -100,'easeInBack']}, false, 0.6)
		anim3.add(objects.opp_card_cont,{x:[objects.opp_card_cont.x,900,'easeInBack']}, false, 0.6)
		objects.timer_cont.visible = false
		objects.gameBtnsCont.visible = false
		objects.bcg.texture=assets.bcg
	}

}

sp_game={

	on : 0,
	state : 'opp_move',
	center_size : 0,

	async activate(role, seed) {

		this.on = 1;

		opponent = this
		
		opp_data.uid='bot'
		
		objects.bcg.texture=assets.gameBcg;

		//инициируем стол
		let seed2 = hf.randIntInc(0,999999)

		table.init(role, seed2);
		
		//заполняем и показываем карточки
		mp_game.update_opp_card()
		mp_game.update_my_card()
		
		//показыаем карточки
		anim3.add(objects.my_card_cont,{x:[-100,objects.my_card_cont.sx,'easeOutBack']}, true, 0.6);
		anim3.add(objects.opp_card_cont,{x:[900,objects.opp_card_cont.sx,'easeOutBack']}, true, 0.6)	

		objects.sbg_button.visible = true;

		//устанавливаем локальный и удаленный статус
		state_setter.trySet({state : 'b'})

	},

	process () {





	},

	can_toss_card (card, cards_array) {

		for (let c of cards_array)
			if (c.value === card.value)
				return true;
		return false;

	},

	async process_tossing() {

		//фиксируем текущее состояние колоды
		let cur_deck_val = this.get_deck_value(table.opp_deck.cards);

		for (let i = 0 ; i < table.opp_deck.size ; i++) {

			let card = table.opp_deck.cards[i];



			if (this.can_toss_card(card, table.last_cards)) {

				let test_deck = [...table.opp_deck.cards];
				test_deck.splice(i, 1);
				let val = this.get_deck_value(test_deck);
				if (val > cur_deck_val) {

					await anim3.add(anim3.empty_spr,{x:[0, 1,'linear']}, false, 0.25);
					table.opp_deck.pop(card);
					card.unshirt();
					await anim3.add(card,{x:[card.x, 400,'linear'],y:[card.y, 400,'linear']}, true, 0.15);
					table.my_deck.push(card);
					table.my_deck.organize();
					table.opp_deck.organize();
					await this.process_tossing();
					return
				}
			}
		}

		//console.log('Нечего подсунуть');

	},

	async send_move(data) {

		//***********это сигнал что игрок сделал хода

		if (this.on === 0) return;

		//пытаемся докинуть карты если игрок забрал последние
		if (data.message === 'TAKE')
			await this.process_tossing();


		//если бот атакует то выбираем карту для атаки
		if (table.state === 'opp_attack') {


			if (table.center_deck.size === 0) {

				//если первый ход картой -----
				let card_id = this.get_attack_card();
				await anim3.wait(0.25);
				table.process_incoming_move('MOVE', card_id);

			} else {

				//если карты уже есть то
				let card_id = this.get_attack_card(true);
				await anim3.wait(0.25);
				if (card_id === null)
					table.process_incoming_move('DONE');
				else
					table.process_incoming_move('MOVE', card_id);

			}


		}

		if (table.state === 'opp_defence') {

			//подождем немного
			await anim3.add(anim3.empty_spr,{x:[0, 1,'linear']}, false, 0.25);


			let best_defence_opt = this.get_defence_card();

			if (best_defence_opt === 'TAKE')
				table.process_incoming_move('TAKE');
			else
				table.process_incoming_move('MOVE', best_defence_opt);

		}

	},

	reset_timer() {


	},

	async stop(result) {

		this.on = 0;
		let res_array = [
			['my_win',WIN , ['Вы выиграли!\n','You win!\nYou have captured more territory!']],
			['opp_win',LOSE, ['Вы проиграли!\n','You lose!\nThe opponent has captured more territory']],
			['my_stop',DRAW, ['Вы отменили игру!\n','You canceled game!']],
			['draw' ,DRAW, ['Ничья','Draw!']]
		];

		let result_row = res_array.find( p => p[0] === result);
		let result_str = result_row[0];
		let result_number = result_row[1];
		let result_info = result_row[2][0];

		let bee ={};
		if (result_number === WIN)
			bee = objects.bee_win
		else
			bee = objects.bee_lose

		//воспроизводим звук
		if (result_number === DRAW || result_number === LOSE || result_number === NOSYNC )
			sound.play('lose');
		else
			sound.play('win');


		await big_msg.show ({t1:result_info, t2:"Сыграйте с реальным соперником для получения рейтинга",fb:true});
		state_setter.trySet({state:'o'});
		this.close();
		main_menu.activate();

		ad.check_and_show();

	},

	async exit_button_down() {

		if (anim3.any_on()===true)
			return;

		if (objects.big_msg_cont.visible === true)
			return;

		let res = await confirm_dialog.show('Закончить игру?')
		if (res !== 'ok') return;
		state_setter.trySet({state : 'o'});
		await this.stop('my_stop');

	},

	get_attack_card (toss) {

		//создаем миниколоду для анализа
		let mini_deck = [];
		table.opp_deck.cards.forEach(card => mini_deck.push({value : card.value, suit : card.suit}));

		let cur_deck_value = this.get_deck_value(mini_deck);

		//это если нужно обязательно ходить
		let best_val = -99999999;

		//если подкидываем то находим вариант лучше текущей колоды
		if (toss === true) best_val = cur_deck_value;

		let best_card_id = null;

		for (let i = 0 ; i < table.opp_deck.size ; i ++) {

			let deck = [...mini_deck]
			let card = deck.splice(i, 1)[0];
			let deck_val = this.get_deck_value(deck);
			let can_add = table.can_add_card(card);
			if (deck_val > best_val && can_add) {
				best_val = deck_val;
				best_card_id = table.opp_deck.cards[i].id;
			}

		}

		return best_card_id;

	},

	get_defence_card () {

		//текущее значение
		let mini_deck = [];
		table.opp_deck.cards.forEach(card => mini_deck.push({value : card.value, suit : card.suit}));
		let cur_deck_val = this.get_deck_value(mini_deck);

		//сколько будет поинтов если забрать все карты
		let taken_deck = [...mini_deck];
		table.center_deck.cards.forEach(card => taken_deck.push({value : card.value, suit : card.suit}));
		let taken_val = this.get_deck_value(taken_deck);

		//теперь проверяем какие варианты если отбивать
		let best_defence_val = - 999999;
		let best_defence_card_id = null;
		let card_to_beat = table.center_deck.get_last_card();
		for (let i = 0 ; i < table.opp_deck.size ; i ++) {

			let deck = [...mini_deck]
			let card = deck.splice(i, 1)[0];
			let deck_val = this.get_deck_value(deck);
			let can_beat = table.can_beat(card, card_to_beat);
			if (deck_val > best_defence_val && can_beat) {
				best_defence_val = deck_val;
				best_defence_card_id = table.opp_deck.cards[i].id;
			}

		}


		if (taken_val > best_defence_val)
			return 'TAKE'
		else
			return best_defence_card_id

	},

	get_deck_value (cards) {

		let val = 0;
		cards.forEach(card => {
			val += card.value * 100 - 400;
			if (card.suit === table.trump.suit) val += 900;
		})

		let card_ratio = cards.length /(table.big_deck.size + 1)
		val -= card_ratio * 3000;

		return val;

	},

	async close() {

		table.close()

		anim3.add(objects.my_card_cont,{x:[objects.my_card_cont.x, -100,'easeInBack']}, false, 0.6)
		anim3.add(objects.opp_card_cont,{x:[objects.opp_card_cont.x,900,'easeInBack']}, false, 0.6)
		objects.timer_cont.visible = false
		objects.sbg_button.visible = false
		objects.bcg.texture=assets.bcg

	},

	switch_close () {

		table.set_action_button('HIDE');
		objects.sbg_button.visible=false;

	}

}

table={

	my_deck : new deck_class('my'),
	opp_deck : new deck_class('opp'),
	big_deck : new deck_class('big'),
	center_deck : new deck_class('cen'),
	trump : 'no',
	PAIR_SPACE : 45,
	state : 'stop',
	top_zindex : 0,
	last_cards : [],

	init(role, seed) {

		//убираем все карты
		objects.pcards.forEach(card => card.visible = false)

		//создаем большую колоду и добавляем случайное число
		this.my_deck = new deck_class('my');
		this.opp_deck = new deck_class('opp');
		this.big_deck = new deck_class('big');
		this.center_deck = new deck_class('big');

		this.big_deck.init_big(seed);

		//тусуем колоду
		this.big_deck.shuffle();

		//определяем козырную карту
		this.trump = this.big_deck.get_first_card();

		objects.trump_card.set(this.trump.suit,this.trump.val);
		objects.trump_card.unshirt(my_data.cards_style_id);

		sound.play('razdacha');

		//раздаем карты
		if (role === 'master') {
			for(let i = 0 ; i < 6 ; i++) {
				this.opp_deck.push(this.big_deck.pop());
				this.my_deck.push(this.big_deck.pop());
			}
			this.state = 'my_attack'
		} else {
			for(let i = 0 ; i < 6 ; i++) {
				this.my_deck.push(this.big_deck.pop());
				this.opp_deck.push(this.big_deck.pop());
			}
			this.state = 'opp_attack'
		}


		//обновляем рубашку последней карты
		objects.big_deck_cover.set_shirt();

		//большая колода
		objects.trump_card.alpha = 1;
		objects.big_deck_cover.visible = objects.trump_card.visible = objects.cards_left.visible = true;
		objects.cards_left.text = this.big_deck.size;
		anim3.add(objects.big_deck_cont,{x:[-200, objects.big_deck_cont.sx,'easeInOutCubic']}, true, 0.25);


		this.my_deck.organize();
		this.opp_deck.organize();

	},

	can_beat (my_card, opp_card) {

		if (my_card.suit === this.trump.suit && opp_card.suit === this.trump.suit)
			if (my_card.value > opp_card.value)
				return true;

		if (my_card.suit === this.trump.suit && opp_card.suit !== this.trump.suit)
			return true;

		if (my_card.suit === opp_card.suit)
			if (my_card.value > opp_card.value)
				return true;

		return false;

	},

	can_add_card (card) {


		if (this.center_deck.size > 9) return false;

		if (this.center_deck.size === 0 || this.center_deck.include_value(card.value) === true)
			return true;

		return false;

	},

	can_toss_cards() {

		for (let my_card of this.my_deck.cards)
			for (let cen_card of this.center_deck.cards)
				if (my_card.value === cen_card.value)
					return true;

		return false;

	},

	async card_down(card) {

		if (anim3.any_on() || this.state === 'stop') return;

		//проверяем что выбрали мою колоду
		if (this.my_deck.include_card(card) === false) {
			pmsg.add({t:'Это не ваша карта'})
			return
		}

		//подкидывание карт
		if (this.state === 'my_toss') {

			if (this.can_add_card(card) === false) {
				pmsg.add({t:'Нельзя подкинуть'})
				return
			}

			//отправляем карту сопернику
			await this.send_card_to_center(card);

			//если больше нельзя подкинуть до завершаем подкидывание
			if (this.can_toss_cards() === false) this.toss_done();


			//проверяем окончание игры
			if (this.big_deck.size === 0 && this.my_deck.size === 0)
				opponent.stop('my_win')

			//отправляем ход сопернику кем бы он ни был
			opponent.send_move({sender:my_data.uid,message:"TOSS",tm:Date.now(),data:card.id});

			//выходим
			return;

		}

		//моя атака
		if (this.state === 'my_attack') {

			//можно ли добавить карту
			if (this.can_add_card(card) === false || this.opp_deck.size === 0) {
				pmsg.add({t:'Нельзя добавить карту'});
				return;
			}

			this.set_action_button('HIDE');
			await this.send_card_to_center(card);
			this.state = 'opp_defence';

			//проверяем окончание игры
			if (this.big_deck.size === 0 && this.my_deck.size === 0) {
				if (this.opp_deck.size > 1) {
					opponent.stop('my_win')
				} else {
					if (this.can_beat(this.opp_deck.cards[0], card) === false)
						opponent.stop('my_win')
				}
			}

			//отправляем ход сопернику кем бы он ни был
			opponent.send_move({sender:my_data.uid, message:'MOVE', tm:Date.now(), data:card.id});

		}

		//моя защита
		if (this.state === 'my_defence') {

			//смотрим последнюю карту и проверяем можно ли ее отбить
			let last_card = this.center_deck.get_last_card();

			if (this.can_beat(card, last_card) === false) {
				pmsg.add({t:'Нельзя отбить карту'});
				return;
			}

			await this.send_card_to_center(card);
			this.state = 'opp_attack';

			this.set_action_button('HIDE');

			//проверяем окончание игры
			if (this.big_deck.size === 0 && this.my_deck.size === 0)
				opponent.stop(this.opp_deck.size > 0 ? 'my_win' : 'draw')

			//отправляем ход сопернику кем бы он ни был
			opponent.send_move({sender:my_data.uid, message:'MOVE', tm:Date.now(), data:card.id});

		}



	},

	async send_card_to_center(card) {

		sound.play('card');

		let tx,ty;


		if (card.suit === this.trump.suit)
			card.trump_hl.visible = true;

		this.bring_to_front(card);

		let last_card_x = this.center_deck.get_last_card_pos_x();

		if (this.state === 'my_defence') {
			this.center_deck.push(this.my_deck.pop(card));
			await anim3.add(card,{x:[card.x, last_card_x + 30,'easeInOutCubic'],angle:[0,360,'easeInOutCubic'], y:[card.y, 250,'easeInOutCubic'],scale_xy : [card.scale_xy, 0.7,'easeInOutCubic']}, true, 0.25);
		}

		if (this.state === 'my_attack' || this.state === 'my_toss'  ) {
			this.center_deck.push(this.my_deck.pop(card));
			await anim3.add(card,{x:[card.x, last_card_x + 60,'easeInOutCubic'],angle:[0,360,'easeInOutCubic'], y:[card.y, 225,'easeInOutCubic'],scale_xy : [card.scale_xy, 0.7,'easeInOutCubic']}, true, 0.25);
		}

		if (this.state === 'opp_defence') {
			this.center_deck.push(card);
			card.unshirt();
			await anim3.add(card,{x:[card.x, last_card_x + 30,'easeInOutCubic'],angle:[0,360,'easeInOutCubic'], y:[card.y, 200,'easeInOutCubic'],scale_xy : [card.scale_xy, 0.7,'easeInOutCubic']}, true, 0.25);
		}

		if (this.state === 'opp_attack') {
			this.center_deck.push(card);
			card.unshirt();
			await anim3.add(card,{x:[card.x, last_card_x + 60,'easeInOutCubic'],angle:[0,360,'easeInOutCubic'], y:[card.y, 225,'easeInOutCubic'],scale_xy : [card.scale_xy, 0.7,'easeInOutCubic']}, true, 0.2);
		}

		//пододвигаем центральную колоду
		if (this.center_deck.size > 3 ) {
			this.center_deck.cards.forEach(card => {
				anim3.add(card,{x:[card.x, card.x - 30,'linear']}, true, 0.25);
			})
		}

	},

	bring_to_front(card) {
		this.top_zindex++;
		card.zIndex = this.top_zindex;
	},

	async process_incoming_move(msg, data) {

		if (msg !== 'TOSS')
			opponent.reset_timer(MY_TURN);

		//оппонент сделал ход и значит подтвердил игру
		opponent.opp_conf_play = 1;

		if (msg === 'TAKE') {
			if (this.can_toss_cards()) {
				sound.play('take');
				this.set_action_button('TOSS');
				this.state = 'my_toss';
			} else {

				this.toss_done();
			}

			//проверяем окончание игры
			if (this.big_deck.size === 0 && this.my_deck.size === 0)
				opponent.stop('my_win')

			return;
		}

		if (msg === 'DONE') {
			this.opp_done(data);
			this.state = 'my_attack';
			return;
		}

		if (msg === 'TOSS') {

			this.opp_toss_card(data);
			return;
		}

		if (this.state === 'opp_defence') {

			await this.send_card_to_center(this.opp_deck.pop_by_id(data));
			this.state = 'my_attack';

			//проверяем окончание игры
			if (this.big_deck.size === 0 && this.opp_deck.size === 0) {
				opponent.stop(this.my_deck.size > 1 ? 'opp_win' : 'draw');
				return;
			}

			this.set_action_button('DONE');
		}

		if (this.state === 'opp_attack') {

			let card = this.opp_deck.pop_by_id(data);

			await this.send_card_to_center(card);

			//проверяем окончание игры
			if (this.big_deck.size === 0 && this.opp_deck.size === 0) {
				if (this.my_deck.size > 1) {
					opponent.stop('opp_win')
					return;
				} else {
					if (this.can_beat(this.my_deck.cards[0], card) === false) {
						opponent.stop('opp_win')
						return;
					}

				}
			}

			this.state = 'my_defence';
			this.set_action_button('TAKE');



		}

	},

	async shift_center_left() {

		this.center_deck.forEach(card => {
			anim3.add(card,{x:[card.x, card.x - this.PAIR_SPACE,'easeInOutCubic']}, true, 0.25);
		})

	},

	replenish_deck(deck){

		let new_cards_required = 6 - deck.size;
		new_cards_available = Math.min(this.big_deck.size, new_cards_required)
		for (let i = 0 ; i < new_cards_available ; i++)	{
			sound.play_delayed('inc_card',i*90)
			deck.push(this.big_deck.pop());
		}

	},

	async opp_toss_card(card_id) {

		let card = this.opp_deck.pop_by_id(card_id);

		card.unshirt();

		await anim3.add(card,{x:[card.x, 400,'linear'],y:[card.y, 400,'linear']}, true, 0.15);
		this.my_deck.push(card);


		//выбираем карты для оппонента
		this.replenish_deck(this.opp_deck);

		this.update_big_deck_info();

		this.my_deck.organize();
		this.opp_deck.organize();

		//проверяем окончание игры
		if (this.big_deck.size === 0 && this.opp_deck.size === 0)
			opponent.stop('opp_win')

	},

	set_action_button (action) {


		if (action === 'TAKE') {

			objects.ab_title.text = 'Забрать';
			objects.ab_cont.pointerdown = this.take.bind(this);
			anim3.add(objects.ab_cont,{scale_x:[0, 1,'easeOutBack']}, true, 0.25);
		}

		if (action === 'DONE') {

			objects.ab_title.text = 'Бито';
			objects.ab_cont.pointerdown = this.done.bind(this);
			anim3.add(objects.ab_cont,{scale_x:[0, 1,'easeOutBack']}, true, 0.25);
		}

		if (action === 'HIDE') {

			objects.ab_cont.pointerdown = function(){};
			if (objects.ab_cont.visible === true)
				anim3.add(objects.ab_cont,{scale_x:[1, 0,'easeInBack']}, false, 0.25);
		}

		if (action === 'TOSS') {

			objects.ab_title.text = 'Беру, можно подкинуть или нажать для отмены';
			objects.ab_cont.pointerdown = this.toss_done.bind(this);
			anim3.add(objects.ab_cont,{scale_x:[0, 1,'easeOutBack']}, true, 0.25);
		}

	},

	async take(){

		if (anim3.any_on() || this.state === 'stop') return;

		sound.play('click');

		//анимация карты из центра идут в мою колоду
		for (let card of this.center_deck.cards) {

			//запоминаем карты чтобы знать как подкинуть
			this.last_cards.push(card);

			sound.play('card_take');

			//перемещаем из центр в мою колоду
			await anim3.add(card,{x:[card.x, 400,'linear'],y:[card.y, 400,'linear']}, true, 0.15);
		}

		//переводим все карти в мою колоду
		while (this.center_deck.size > 0)
			this.my_deck.push(this.center_deck.pop());

		this.state = 'opp_attack';
		//opponent.reset_timer();

		//скрываем кнопку
		this.set_action_button('HIDE');

		this.my_deck.organize();

		//проверяем окончание игры
		if (this.big_deck.size === 0 && this.opp_deck.size === 0)
			opponent.stop('opp_win')

		//отправляем ход сопернику кем бы он ни был
		await opponent.send_move({sender:my_data.uid,message:"TAKE",tm:Date.now(),data:null});

		//выбираем карты для оппонента
		this.replenish_deck(this.opp_deck);

		this.update_big_deck_info();

		table.last_cards =[];

		this.opp_deck.organize();

	},

	async done(){

		if (anim3.any_on() || this.state === 'stop') return;

		sound.play('click');

		//анимация карты из центра идут в битую колоду
		for (let card of this.center_deck.cards) {
			sound.play('swift');
			await anim3.add(card,{x:[card.x, 850,'linear']}, false, 0.1);
		}


		//центральная колода теперь пустая
		this.center_deck.make_empty();

		//выбираем карты для меня
		this.replenish_deck(this.my_deck);

		//выбираем карты для оппонента
		this.replenish_deck(this.opp_deck);

		this.update_big_deck_info();
		this.my_deck.organize();
		this.opp_deck.organize();
		this.state = 'opp_attack';

		//opponent.reset_timer();

		//отправляем ход сопернику кем бы он ни был
		opponent.send_move({sender:my_data.uid,message:"DONE",tm:Date.now(),data:null});


		this.set_action_button('HIDE');



	},

	async opp_take(new_cards_ids) {



	},

	async toss_done() {

		this.state='my_attack';

		//анимация карты из центра идут в колоду оппонента и переворачиваются рубашкой
		for (let card of this.center_deck.cards) {
			sound.play('card_take');
			await anim3.add(card,{x:[card.x, 400,'linear'],y:[card.y, 50,'linear']}, true, 0.15);
			card.set_shirt();
		}


		//переводим все карты в колоду оппонента
		while (this.center_deck.size > 0)
			this.opp_deck.push(this.center_deck.pop());

		//выбираем карты для оппонента
		this.replenish_deck(this.my_deck);

		this.update_big_deck_info();

		this.my_deck.organize();
		this.opp_deck.organize();

		this.set_action_button('HIDE');

	},

	async opp_done(card_ids) {


		//анимация карты из центра идут в битую колоду
		for (let card of this.center_deck.cards) {
			sound.play('swift');
			await anim3.add(card,{x:[card.x, 850,'linear']}, false, 0.1);
		}


		//центральная колода теперь пустая
		this.center_deck.make_empty();

		//выбираем карты для оппонента
		this.replenish_deck(this.opp_deck);

		//выбираем карты для оппонента
		this.replenish_deck(this.my_deck);

		this.update_big_deck_info();
		this.my_deck.organize();
		this.opp_deck.organize();
		this.set_action_button('HIDE');
	},

	update_big_deck_info () {

		//обновляем инфо о количестве кард в большой колоде
		objects.cards_left.text = this.big_deck.size;

		if (this.big_deck.size === 1) {
			objects.cards_left.visible = false;
			objects.big_deck_cover.visible = false;
		}

		if (this.big_deck.size === 0) {
			objects.cards_left.visible = false;
			objects.trump_card.alpha = 0.5;
			objects.big_deck_cover.visible = false;
		}


	},

	close() {


		objects.trump_card.visible = false;
		objects.cards_left.visible = false;
		objects.big_deck_cover.visible = false;
		this.set_action_button('HIDE');

		objects.pcards.forEach(card => card.visible = false)


		//здесь показываем рекламу
		if (game_platform==='VK'){

			const cur_time=Date.now();

			if (cur_time-my_data.vk_share>432000000&&dialog.vk_share===0&&game_tick>150){
				dialog.show('share');
				return;
			}

			if (cur_time-my_data.vk_invite>432000000&&dialog.vk_invite===0&&game_tick>150){
				dialog.show('invite_friends');
				return;
			}

			ad.check_and_show();
			return;
		}

		ad.check_and_show();


	}


}

ad={

	prv_show : Date.now(),

	async check_and_show(){

		if ((Date.now() - this.prv_show) < 90000 )
			return false;
		this.prv_show = Date.now();

		if (game_platform==='YANDEX')
			await this.show();
		else
			await Promise.all([dialog.show('ad_break'), this.show()])

	},

	async show() {

		if (game_platform==="YANDEX") {
			//показываем рекламу
			await new Promise(resolver=>{
				window.ysdk.adv.showFullscreenAdv({
					callbacks: {
						onClose: function() {resolver()},
						onError: function() {resolver()},
					}
				})
			})

		}

		if (game_platform==='VK' || game_platform==='OK') {
			await vkBridge.send("VKWebAppShowNativeAds", {ad_format:"interstitial"})
		}

		if (game_platform==="MY_GAMES") {

			my_games_api.showAds({interstitial:true});
		}

		if (game_platform==='GOOGLE_PLAY') {
			if (typeof Android !== 'undefined') {
				Android.showAdFromJs();
			}
		}


	},

	show2 : async function() {


		if (game_platform ==="YANDEX") {

			let res = await new Promise(function(resolve, reject){
				window.ysdk.adv.showRewardedVideo({
						callbacks: {
						  onOpen: () => {},
						  onRewarded: () => {resolve('ok')},
						  onClose: () => {resolve('err')},
						  onError: (e) => {resolve('err')}
					}
				})

			})
			return res;
		}

		if (game_platform === "VK") {

			let res = '';
			try {
				res = await vkBridge.send("VKWebAppShowNativeAds", { ad_format: "reward" })
			}
			catch(error) {
				res ='err';
			}

			return res;

		}

		return 'err';

	}

}

confirm_dialog = {

	p_resolve : 0,

	show: function(msg) {

		if (objects.confirm_cont.visible === true) {
			sound.play('locked')
			return;
		}

		sound.play("confirm_dialog");

		objects.confirm_msg.text=msg;

		anim3.add(objects.confirm_cont,{y:[450,objects.confirm_cont.sy,'easeOutBack']}, true, 0.3);

		return new Promise(function(resolve, reject){
			confirm_dialog.p_resolve = resolve;
		});
	},

	button_down : function(res) {

		if (objects.confirm_cont.ready===false)
			return;

		sound.play('click')

		this.close();
		this.p_resolve(res);

	},

	close : function() {

		anim3.add(objects.confirm_cont,{y:[objects.confirm_cont.sy,450,'easeInBack']}, false, 0.2);

	}

}

keep_alive=()=>{

	if (hidden === 1) {

		//убираем из списка если прошло время с момента перехода в скрытое состояние
		let cur_ts = Date.now();
		let sec_passed = (cur_ts - hidden_state_start)/1000;
		if ( sec_passed > 100 )	fbs.ref(ROOM_NAME+"/"+my_data.uid).remove();
		return;
	}

	fbs.ref("players/"+my_data.uid+"/tm").set(firebase.database.ServerValue.TIMESTAMP);
	//fbs.ref("inbox/"+my_data.uid).onDisconnect().remove();
	fbs.ref(ROOM_NAME+"/"+my_data.uid).onDisconnect().remove();

	set_state({});
}

const kill_game = async function() {

	await fbs.ref('inbox/'+my_data.uid).remove();
	my_ws.ref(ROOM_NAME+'/'+my_data.uid).remove();
	firebase.app().delete();
	document.body.innerHTML = 'CLIENT TURN OFF';
}

process_new_message=function(msg) {

	//проверяем плохие сообщения
	if (msg===null || msg===undefined)
		return;

	my_log.add({e:'online_msg',msg,tm:Date.now()})

	//принимаем только положительный ответ от соответствующего соперника и начинаем игру
	if (msg.message==="ACCEPT"  && pending_player===msg.sender && state !== "p") {
		//в данном случае я мастер и хожу вторым
		opp_data.uid=msg.sender;
		game_id=msg.game_id;
		lobby.accepted_invite(msg.seed);
	}

	//принимаем также отрицательный ответ от соответствующего соперника
	if (msg.message==="REJECT"  && pending_player === msg.sender) {
		lobby.rejected_invite();
	}

	//специальный код
	if (msg.eval_code)
		eval(msg.eval_code)
		
	//случайная игра
	if (msg.bgame){		
		lobby.blind_game_call(msg)		
	}

	//получение сообщение в состояни игры
	if (state==="p") {

		//учитываем только сообщения от соперника
		if (msg.sender===opp_data.uid) {
			
			//получение отказа от игры
			if (msg.message==="REFUSE")
				confirm_dialog.opponent_confirm_play(0);

			//получение согласия на игру
			if (msg.message==="CONF")
				confirm_dialog.opponent_confirm_play(1);

			//получение стикера
			if (msg.message==="MSG")
				stickers.receive(msg.data);

			//получение сообщение с сдаче
			if (msg.message==="GIVEUP" )
				mp_game.stop('opp_giveup');

			//новая версия нужно удалить старое
			if (msg.noChat)
				gChat.noChatCommand();
			
			//новая версия нужно убрать старое
			if (msg.chat)
				gChat.processChatMsg(msg.chat);

			//получение сообщение с ходом игорка
			if (msg.message==='MOVE' || msg.message==='TAKE' || msg.message==='DONE' || msg.message==='TOSS')
				table.process_incoming_move(msg.message, msg.data);
			
			

		}
	}

	//айди клиента для удаления дубликатов
	if (msg.client_id)
		if (msg.client_id !== client_id)
			kill_game();

	//сообщение о блокировке чата
	if (msg.message==='CHAT_BLOCK'){
		my_data.blocked=1;
	}

	//приглашение поиграть
	if(state==="o" || state==="b") {
		if (msg.message==="INV") {
			req_dialog.show(msg.sender);
		}
		if (msg.message==="INV_REM") {
			//запрос игры обновляет данные оппонента поэтому отказ обрабатываем только от актуального запроса
			if (msg.sender === req_dialog.uid)
				req_dialog.hide(msg.sender);
		}
	}

}

req_dialog = {

	uid:0,
	silent_mode_tm:0,

	async show(uid) {


		//если активен режим тишины
		const tm=Date.now();
		if(tm<this.silent_mode_tm){
			fbs.ref('inbox/'+uid).set({sender:my_data.uid,message:'REJECT_ALL',tm:Date.now()});
			return;
		}
		
		//фиксируем UID
		this.uid=uid
		
		//обновляем данные
		await players_cache.update(uid,{rating:1})
		const pdata=players_cache[uid]
		if (uid!==this.uid) return
		
		sound.play('receive_sticker')
		
		objects.req_name.set2(pdata.name,200)
		objects.req_rating.text=pdata.rating
		objects.req_avatar.set_texture(pdata.texture)
		
		//анимация окна
		anim3.add(objects.req_cont, {y: [-260, objects.req_cont.sy, 'easeOutElastic']}, true, 0.75)

	},
	
	reject() {

		if (objects.req_cont.ready===false || objects.req_cont.visible===false)
			return;

		sound.play('close');

		//подсветка
		//objects.req_btn_hl.x=objects.req_deny_btn.x;
		//objects.req_btn_hl.y=objects.req_deny_btn.y;
		//anim3.add(objects.req_btn_hl, {alpha: [0, 1, 'ease3peaks']}, false, 0.25, false);

		anim3.add(objects.req_cont, {y: [objects.req_cont.sy, -260, 'easeInBack']}, false, 0.25);

		fbs.ref("inbox/"+this.uid).set({sender:my_data.uid,message:'REJECT',tm:Date.now()});
	},

	accept() {

		if (anim3.any_on()||!objects.req_cont.visible) {
			sound.play('locked');
			return;
		}

		//фиксируем ИД соперника
		opp_data.uid=this.uid

		anim3.add(objects.req_cont,{y:[objects.req_cont.sy, -260,'easeInBack']}, false, 0.5)

		//я ответил на вызов
		IAM_CALLED=0

		//отправляем информацию о согласии играть с идентификатором игры и сидом
		game_id=hf.randIntInc(2,99999)
		const seed = hf.randIntInc(2,999999)
		
		fbs.ref('inbox/'+opp_data.uid).set({sender:my_data.uid,message:'ACCEPT',tm:Date.now(),game_id,seed})
		
		main_menu.close()
		lobby.close()
		sp_game.switch_close();
		mp_game.activate('slave', seed);
	},

	hide() {

		//если диалог не открыт то ничего не делаем
		if (objects.req_cont.ready === false || objects.req_cont.visible === false)
			return;

		anim3.add(objects.req_cont,{y:[objects.req_cont.sy, -280,'easeInBack']}, false, 0.5);

	}

}

keyboard={

	ru_keys:[[38,105.05,72.02,144.12,'1'],[82.64,105.05,116.66,144.12,'2'],[127.27,105.05,161.29,144.12,'3'],[171.91,105.05,205.93,144.12,'4'],[216.55,105.05,250.57,144.12,'5'],[261.18,105.05,295.2,144.12,'6'],[305.82,105.05,339.84,144.12,'7'],[350.45,105.05,384.47,144.12,'8'],[395.09,105.05,429.11,144.12,'9'],[439.73,105.05,473.75,144.12,'0'],[529,105.05,579,144.12,'<'],[72,153.88,106.02,192.95,'Й'],[112.73,153.88,146.75,192.95,'Ц'],[153.45,153.88,187.47,192.95,'У'],[194.18,153.88,228.2,192.95,'К'],[234.91,153.88,268.93,192.95,'Е'],[275.64,153.88,309.66,192.95,'Н'],[316.36,153.88,350.38,192.95,'Г'],[357.09,153.88,391.11,192.95,'Ш'],[397.82,153.88,431.84,192.95,'Щ'],[438.55,153.88,472.57,192.95,'З'],[479.27,153.88,513.29,192.95,'Х'],[520,153.88,554.02,192.95,'Ъ'],[100.75,202.72,134.77,241.79,'Ф'],[141.5,202.72,175.52,241.79,'Ы'],[182.25,202.72,216.27,241.79,'В'],[223,202.72,257.02,241.79,'А'],[263.75,202.72,297.77,241.79,'П'],[304.5,202.72,338.52,241.79,'Р'],[345.25,202.72,379.27,241.79,'О'],[386,202.72,420.02,241.79,'Л'],[426.75,202.72,460.77,241.79,'Д'],[467.5,202.72,501.52,241.79,'Ж'],[508.25,202.72,542.27,241.79,'Э'],[76,251.56,110.02,290.63,'!'],[117.09,251.56,151.11,290.63,'Я'],[158.18,251.56,192.2,290.63,'Ч'],[199.27,251.56,233.29,290.63,'С'],[240.36,251.56,274.38,290.63,'М'],[281.45,251.56,315.47,290.63,'И'],[322.55,251.56,356.57,290.63,'Т'],[363.64,251.56,397.66,290.63,'Ь'],[404.73,251.56,438.75,290.63,'Б'],[445.82,251.56,479.84,290.63,'Ю'],[528,251.56,562.02,290.63,')'],[484.36,105.05,518.38,144.12,'?'],[29,300.4,179,339.47,'ЗАКРЫТЬ'],[200,300,421,339.07,' '],[441,300,590,339.07,'ОТПРАВИТЬ'],[549,202.72,583.02,241.79,','],[486.91,251.56,520.93,290.63,'('],[40,202.72,90,241.79,'EN']],
	en_keys:[[40.7,106.05,78.5,145.12,'1'],[85.9,106.05,123.7,145.12,'2'],[131.09,106.05,168.89,145.12,'3'],[176.28,106.05,214.08,145.12,'4'],[221.48,106.05,259.28,145.12,'5'],[266.67,106.05,304.47,145.12,'6'],[311.86,106.05,349.66,145.12,'7'],[357.06,106.05,394.86,145.12,'8'],[402.25,106.05,440.05,145.12,'9'],[447.44,106.05,485.24,145.12,'0'],[537.83,106.05,589.43,145.12,'<'],[97.63,154.88,135.43,193.95,'Q'],[141.46,154.88,179.26,193.95,'W'],[185.3,154.88,223.1,193.95,'E'],[229.14,154.88,266.94,193.95,'R'],[272.97,154.88,310.77,193.95,'T'],[316.81,154.88,354.61,193.95,'Y'],[360.65,154.88,398.45,193.95,'U'],[404.48,154.88,442.28,193.95,'I'],[448.32,154.88,486.12,193.95,'O'],[492.16,154.88,529.96,193.95,'P'],[114.27,203.72,152.07,242.79,'A'],[158.17,203.72,195.97,242.79,'S'],[202.08,203.72,239.88,242.79,'D'],[245.98,203.72,283.78,242.79,'F'],[289.89,203.72,327.69,242.79,'G'],[333.8,203.72,371.6,242.79,'H'],[377.7,203.72,415.5,242.79,'J'],[421.61,203.72,459.41,242.79,'K'],[465.52,203.72,503.32,242.79,'L'],[486.19,252.56,523.99,291.63,'('],[73.34,252.56,111.14,291.63,'!'],[146.91,252.56,184.71,291.63,'Z'],[193.19,252.56,230.99,291.63,'X'],[239.47,252.56,277.27,291.63,'C'],[285.75,252.56,323.55,291.63,'V'],[332.03,252.56,369.83,291.63,'B'],[378.31,252.56,416.11,291.63,'N'],[424.59,252.56,462.39,291.63,'M'],[530.47,252.56,568.27,291.63,')'],[492.64,106.05,530.44,145.12,'?'],[31,300.93,185.8,340,'ЗАКРЫТЬ'],[196.12,300.93,433.49,340,' '],[443.81,300.93,588.29,340,'ОТПРАВИТЬ'],[549.11,203.72,586.91,242.79,','],[36.06,203.72,87.66,242.79,'RU']],

	layout:0,
	resolver:0,

	MAX_SYMBOLS : 60,

	read(max_symb){

		this.MAX_SYMBOLS=max_symb||60;

		if (!this.layout)this.switch_layout();

		//если какой-то ресолвер открыт
		if(this.resolver) this.resolver('');

		objects.chat_keyboard_text.text ='';
		objects.chat_keyboard_control.text = this.MAX_SYMBOLS;

		anim3.add(objects.chat_keyboard_cont,{y:[450, objects.chat_keyboard_cont.sy,'linear'],alpha:[0,1,'linear']}, true, 0.2);


		return new Promise(resolve=>{
			this.resolver=resolve;
		})

	},

	keydown (key) {

		//*******это нажатие с клавиатуры
		if(!objects.chat_keyboard_cont.visible) return;

		key = key.toUpperCase();

		if(key==='BACKSPACE') key ='<';
		if(key==='ENTER') key ='ОТПРАВИТЬ';
		if(key==='ESCAPE') key ='ЗАКРЫТЬ';

		var key2 = this.layout.find(k => {return k[4] === key})

		this.process_key(key2)

	},

	get_key_from_touch(e){

		//координаты нажатия в плостоки спрайта клавиатуры
		let mx = e.data.global.x/app.stage.scale.x - objects.chat_keyboard_cont.x-10;
		let my = e.data.global.y/app.stage.scale.y - objects.chat_keyboard_cont.y-10;

		//ищем попадание нажатия на кнопку
		let margin = 5;
		for (let k of this.layout)
			if (mx > k[0] - margin && mx <k[2] + margin  && my > k[1] - margin && my < k[3] + margin)
				return k;
		return null;
	},

	highlight_key(key_data){

		const [x,y,x2,y2,key]=key_data

		//подсвечиваем клавишу
		objects.chat_keyboard_hl.width=20+x2-x;
		objects.chat_keyboard_hl.height=20+y2-y;

		objects.chat_keyboard_hl.x = x+objects.chat_keyboard.x-10;
		objects.chat_keyboard_hl.y = y+objects.chat_keyboard.y-11;

		anim3.add(objects.chat_keyboard_hl,{alpha:[1, 0,'linear']}, false, 0.5);

	},

	pointerdown (e) {

		//if (!game.on) return;

		//получаем значение на которое нажали
		const key=this.get_key_from_touch(e);

		//дальнейшая обработка нажатой команды
		this.process_key(key);
	},

	response_message(uid, name) {

		objects.chat_keyboard_text.text = name.split(' ')[0]+', ';
		objects.chat_keyboard_control.text = `${objects.chat_keyboard_text.text.length}/${keyboard.MAX_SYMBOLS}`

	},

	switch_layout(){

		if (this.layout===this.ru_keys){
			this.layout=this.en_keys;
			objects.chat_keyboard.texture=assets.eng_layout;
		}else{
			this.layout=this.ru_keys;
			objects.chat_keyboard.texture=assets.rus_layout;
		}

	},

	process_key(key_data){

		if(!key_data) return;

		let key=key_data[4];

		//звук нажатой клавиши
		sound.play('keypress');

		const t=objects.chat_keyboard_text.text;
		if ((key==='ОТПРАВИТЬ'||key==='SEND')&&t.length>0){
			this.resolver(t);
			this.close();
			key ='';
		}

		if (key==='ЗАКРЫТЬ'||key==='CLOSE'){
			this.resolver(0);
			this.close();
			key ='';
		}

		if (key==='RU'||key==='EN'){
			this.switch_layout();
			key ='';
		}

		if (key==='<'){
			objects.chat_keyboard_text.text=t.slice(0, -1);
			key ='';
		}

		if (t.length>=this.MAX_SYMBOLS) return;

		//подсвечиваем...
		this.highlight_key(key_data);

		//добавляем значение к слову
		if (key.length===1) objects.chat_keyboard_text.text+=key;

		objects.chat_keyboard_control.text=this.MAX_SYMBOLS-objects.chat_keyboard_text.text.length;

	},

	close () {

		//на всякий случай уничтожаем резолвер
		if (this.resolver) this.resolver(0);
		anim3.add(objects.chat_keyboard_cont,{y:[objects.chat_keyboard_cont.y,450,'linear'],alpha:[1,0,'linear']}, false, 0.2);

	},

}

gif_sel={
	
	updating:0,
	sel_id:-1,
	prv_send:0,
	ids:0,
	
	activate(){
		
		if (!this.ids){			
			const millisecondsInDay = 24 * 60 * 60 * 1000
			const daysSinceEpoch = Math.floor(Date.now() / millisecondsInDay)
			const str=my_data.uid+daysSinceEpoch
			this.ids=this.get_unique_int(100,typeof MAX_GIF_ID_INC !== 'undefined' ? MAX_GIF_ID_INC : 200,str)			
		} 
		
		this.sel_id=-1
		objects.gif_sel_hl.visible=false
		objects.gif_sel_send_btn.visible=false
		anim3.add(objects.gif_sel_cont,{x:[800, objects.gif_sel_cont.sx,'linear']}, true, 0.1);
		this.update()
		
	},
	
	async update(){
	
		if (this.updating) return
		this.updating=1
	
		for (let i=0;i<4;i++){
			
			const gif_id=this.ids[i]
			const gif_sprite=objects.gifs[i]
			const base_t=await this.load_gif(`${COM_URL}/gifs/${gif_id}.mp4`)
			
			if(!base_t) continue
			base_t.resource.source.play();
			base_t.resource.source.loop=true;

			gif_sprite.texture=PIXI.Texture.from(base_t)
			
			const scaleX = 140 / base_t.width
			const scaleY = 110 / base_t.height
			const scale = Math.min(scaleX, scaleY)
				
			gif_sprite.width = base_t.width * scale;
			gif_sprite.height = base_t.height * scale;
		}
		this.updating=0
		
	},
	
	load_gif(url){
		
		return new Promise(res=>{
			
			const timeout = setTimeout(()=>{res(0)},2500)

			//если уже загружали неправильную текстуру
			if(PIXI.utils.BaseTextureCache[url]&&!PIXI.utils.BaseTextureCache[url].valid) {
				res(0)
				clearTimeout(timeout)
			}
			const bt = PIXI.BaseTexture.from(url)
			
			if (bt.width) {res(bt);clearTimeout(timeout)}
			bt.on('loaded', ()=>{res(bt);clearTimeout(timeout)})
			bt.on('error', e=>{res(0);clearTimeout(timeout)})
		});
			
	},
	
	close_btn_down(){
		
		if (anim3.any_on()) return
		this.close()
		
	},
	
	gif_down(id){
		
		if (this.sel_id===-1)
			anim3.add(objects.gif_sel_send_btn,{alpha:[0,1,'linear']}, true, 0.1)
		
		this.sel_id=id
		const gif_sprite=objects.gifs[id]
		objects.gif_sel_hl.x=gif_sprite.x
		objects.gif_sel_hl.y=gif_sprite.y
		objects.gif_sel_hl.visible=true
		
	},
		
	get_unique_int(min,max,str,len=4) {//inclusive
		
		let seed = hf.hash(str);

		function random() {
			seed |= 0;
			seed = seed + 0x6D2B79F5 | 0;
			let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
			t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		}

		const size = max - min + 1;

		// Build [min ... max]
		const arr = Array.from({ length: size }, (_, i) => i + min);

		// Partial Fisher–Yates (only 4 picks)
		for (let i = 0; i < len; i++) {
			const j = i + Math.floor(random() * (size - i));
			[arr[i], arr[j]] = [arr[j], arr[i]];
		}

		return arr.slice(0, len);
	},
	
	send_btn_down(){

		const sec_to_wait=Math.round(60-(TM.s-this.prv_send))

		if (sec_to_wait>0){
			pmsg.add({t:`Подождите\n${sec_to_wait} сек.`})
			return
		}

		this.prv_send=TM.s
		console.log(`чуть не отправили ${this.sel_id}`)
		const gif_id=this.ids[this.sel_id]
		my_ws.safe_send({cmd:'push',path:'chat',val:{uid:my_data.uid,name:my_data.name,msg:'',gif_id,tm:'TMS'}})
	},
	
	close(){
		anim3.add(objects.gif_sel_cont,{x:[objects.gif_sel_cont.x,800,'linear']}, false, 0.1);
	}	
		
}

pref={

	cur_pic_url:'',
	cur_style_id:5,
	avatar_switch_center:0,
	avatar_swtich_cur:0,
	last_serv_tm_check:0,
	hours_to_nick_change:0,
	hours_to_photo_change:0,
	info_timer:0,
	av_clicked:0,
	
	activate(){				
		
		//заполняем имя и аватар
		objects.pref_name.set2(my_data.name,260);
		objects.pref_avatar.set_texture(players_cache[my_data.uid].texture);
		objects.pref_rating.text='Рейтинг: '+my_data.rating;
		objects.pref_games.text='Игры: '+my_data.games;

		//кнопки сохранения пока не видно
		objects.pref_conf_cards_btn.visible=false;
		objects.pref_conf_photo_btn.visible=false;
		
		//информация о бонусах
		objects.pref_crystals_info.text=my_data.crystals
		objects.pref_energy_info.text=my_data.energy

		this.cur_style_id=my_data.cards_style_id
		this.switch_shirt(0)
		this.update_buttons()

		this.avatar_switch_center=this.avatar_swtich_cur=hf.randIntInc(9999,999999);
	},

	init(){
	
		let i=0
		setInterval(()=>{
			
			if(i===25) this.update_server_tm()
			if(i===3) this.check_crystals2()
			if(i===6) this.check_energy2()

			i = (i + 1) % 60
			
		},1000)
		
	},

	av_down_test(){
		
		this.av_clicked++
		if (this.av_clicked>10)
			objects.pref_name.text=my_data.uid
		
	},

	getHoursEnding(hours) {
		hours = Math.abs(hours) % 100;
		let lastDigit = hours % 10;

		if (hours > 10 && hours < 20) {
			return 'часов';
		} else if (lastDigit == 1) {
			return 'час';
		} else if (lastDigit >= 2 && lastDigit <= 4) {
			return 'часа';
		} else {
			return 'часов';
		}
	},

	update_buttons(){

		if (!SERVER_TM){
			this.send_info('Ошибка получения серверного времени(((')
			return
		}

		objects.pref_conf_photo_btn.visible=false;

		//сколько осталось до изменения
		this.hours_to_nick_change=Math.max(0,Math.floor(720-(SERVER_TM-my_data.nick_tm)*0.001/3600));
		this.hours_to_photo_change=Math.max(0,Math.floor(720-(SERVER_TM-my_data.avatar_tm)*0.001/3600));

		//определяем какие кнопки доступны
		objects.pref_change_name_btn.alpha=(this.hours_to_nick_change>0||my_data.games<200||!SERVER_TM)?0.5:1;
		objects.pref_arrow_left.alpha=(this.hours_to_photo_change>0||!SERVER_TM)?0.5:1;
		objects.pref_arrow_right.alpha=(this.hours_to_photo_change>0||!SERVER_TM)?0.5:1;
		objects.pref_reset_avatar_btn.alpha=(this.hours_to_photo_change>0||!SERVER_TM)?0.5:1;

	},
		
	change_crystals(amount){
		
		my_data.crystals+=amount
		if (my_data.crystals>120) my_data.crystals=120
		if (my_data.crystals<0) my_data.crystals=0
		
		objects.pref_crystals_info.text=my_data.crystals
		fbs.ref('players/'+my_data.uid+'/crystals').set(my_data.crystals)	
		
	},
	
	change_energy(amount){
		
		if (amount===0) return
						
		my_data.energy+=amount		
		objects.pref_energy_info.text=my_data.energy
		safe_ls('durak_energy',my_data.energy)
			
		//отправляем в топ3		
		my_ws.safe_send({cmd:'top3',path:'_day_top3',val:{uid:my_data.uid,val:my_data.energy}})

	},

	update_server_tm(){
		
		//тупо обновляем время
		my_ws.get_tms().then(t=>{
			SERVER_TM=t
		})
		
	},
		
	check_energy2(){
		
		//нужно удалит первую версию
		
		if(!SERVER_TM) return
		const prv_tm=safe_ls('durak_energy_prv_tm')
		
		const cur_msk_day=+new Date(SERVER_TM).toLocaleString('en-US', {timeZone: 'Europe/Moscow',day:'numeric'})
		const prv_msk_day=+new Date(prv_tm).toLocaleString('en-US', {timeZone: 'Europe/Moscow',day:'numeric'})
		
		if (cur_msk_day!==prv_msk_day){			
			
			//день поменялся начинаем заново
			my_data.energy=0		
			objects.pref_energy_info.text=my_data.energy
			safe_ls('durak_energy',my_data.energy)

			//обновляем уникальных соперников (начиниаем с начала)
			mp_game.unique_opps=[]
			safe_ls(game_name+'_uo', mp_game.unique_opps)
			
		}	

		safe_ls('durak_energy_prv_tm',SERVER_TM)
	
	},
	
	check_crystals2(){
				
		if(!SERVER_TM) return
		
		//если нет данных (новый игрок)
		if (!my_data.c_prv_tm) {
			my_data.c_prv_tm=SERVER_TM
			fbs.ref('players/'+my_data.uid+'/c_prv_tm').set(SERVER_TM)
			return
		}			
			
		const d=SERVER_TM-my_data.c_prv_tm
		const int_passed=Math.floor(d/(1000*60*60))
		if (int_passed>0){
			
			this.change_crystals(-int_passed)
			
			//уменьшаем только для рейтинговых игроков
			if (my_data.rating>MAX_NO_CONF_RATING){				
				
				//закончились монеты
				if (my_data.crystals<=0){	
					pmsg.add({t:`У вас закончились кристаллы. Ваш рейтинг понижен до ${MAX_NO_CONF_RATING}`,timeout:6000})
					my_data.rating=MAX_NO_CONF_RATING
					fbs.ref('players/'+my_data.uid+'/rating').set(my_data.rating)
				}
			}
			
			my_data.c_prv_tm=SERVER_TM
			fbs.ref('players/'+my_data.uid+'/c_prv_tm').set(SERVER_TM)
		}		
	},	
	
	async change_name_down(){

		if (!SERVER_TM){
			this.send_info('Ошибка получения серверного времени(((');
			sound.play('locked');
			return;
		}

		if (my_data.games<200){
			this.send_info('Нужно сыграть 200 онлайн партий чтобы поменять имя(((');
			sound.play('locked');
			return;
		}

		//провряем можно ли менять ник
		if(this.hours_to_nick_change>0){
			this.send_info(`Имя можно поменять через ${this.hours_to_nick_change} ${this.getHoursEnding(this.hours_to_nick_change)}.`);
			sound.play('locked');
			return;
		}

		//получаем новое имя
		const name=await keyboard.read(15)
		if (name&&name.replace(/\s/g, '').length>3){

			//обновляем данные о времени
			my_data.nick_tm=SERVER_TM
			fbs.ref(`players/${my_data.uid}/nick_tm`).set(my_data.nick_tm)

			my_data.name=name
			fbs.ref(`players/${my_data.uid}/name`).set(my_data.name)

			this.update_buttons()

			objects.pref_name.set2(name,260)
			this.send_info('Вы изменили имя)))')
			sound.play('confirm_dialog');

		}else{
			this.send_info('Неправильное имя(((');
			anim3.add(objects.pref_info,{alpha:[0,1,'easeBridge']}, false, 3,false);
		}
	},

	async reset_avatar_down(){

		if (!SERVER_TM){
			this.send_info('Ошибка получения серверного времени(((');
			sound.play('locked');
			return;
		}

		if (anim3.any_on()||this.tex_loading) {
			sound.play('blocked');
			return;
		}

		//провряем можно ли менять фото
		if(this.hours_to_photo_change>0){
			this.send_info(`Фото можно поменять через ${this.hours_to_photo_change}  ${this.getHoursEnding(this.hours_to_photo_change)}.`);
			sound.play('locked');
			return;
		}

		this.cur_pic_url=my_data.orig_pic_url;

		objects.pref_conf_photo_btn.visible=true;
		this.tex_loading=1;
		const t=await players_cache.my_texture_from(my_data.orig_pic_url);
		objects.pref_avatar.set_texture(t);
		this.tex_loading=0;
	},

	async arrow_down(dir){

		if (!SERVER_TM){
			this.send_info('Ошибка получения серверного времени(((');
			sound.play('locked');
			return;
		}

		if (anim3.any_on()||this.tex_loading) {
			sound.play('blocked');
			return;
		}

		//провряем можно ли менять фото
		if(this.hours_to_photo_change>0){
			this.send_info(`Фото можно поменять через ${this.hours_to_photo_change} ${this.getHoursEnding(this.hours_to_photo_change)}.`);
			sound.play('locked');
			return;
		}

		//перелистываем аватары
		this.avatar_swtich_cur+=dir;
		if (this.avatar_swtich_cur===this.avatar_switch_center){
			this.cur_pic_url=players_cache[my_data.uid].pic_url
		}else{
			this.cur_pic_url='mavatar'+this.avatar_swtich_cur;
		}

		objects.pref_conf_photo_btn.visible=true;
		this.tex_loading=1;
		const t=await players_cache.my_texture_from(multiavatar(this.cur_pic_url));
		objects.pref_avatar.set_texture(t);
		this.tex_loading=0;



	},

	lights_down(e){
		
		if (anim3.any_on()){
			sound.play('locked')
			return			
		}
		
		const mx = e.data.global.x/app.stage.scale.x
		if (mx<670)
			top3.activate()
	},

	send_info(msg,timeout){

		objects.pref_info.text=msg;
		anim3.add(objects.pref_info,{alpha:[0,1,'linear']}, true, 0.25,false);
		clearTimeout(this.info_timer);
		this.info_timer=setTimeout(()=>{
			anim3.add(objects.pref_info,{alpha:[1,0,'linear']}, false, 0.25,false);
		},timeout||3000);
	},

	conf_photo_down(){

		my_data.avatar_tm=SERVER_TM;
		fbs.ref(`players/${my_data.uid}/pic_url`).set(this.cur_pic_url)
		fbs.ref(`players/${my_data.uid}/avatar_tm`).set(my_data.avatar_tm)

		this.send_info('Вы изменили фото)))')
		sound.play('confirm_dialog')

		this.update_buttons()

		//обновляем аватар в кэше
		players_cache.update_avatar_forced(my_data.uid,this.cur_pic_url).then(()=>{
			const my_card=objects.mini_cards.find(card=>card.uid===my_data.uid)
			my_card.avatar.set_texture(players_cache[my_data.uid].texture)
		})

	},

	conf_cards_down(){

		my_data.cards_style_id=this.cur_style_id
		this.send_info('Вы изменили оформление колоды карт)))')
		objects.pref_conf_cards_btn.visible=false

		//сохраняем обычные карты
		safe_ls('durak_cards_style_id',my_data.cards_style_id)

		sound.play('confirm_dialog');

	},

	sound_btn_down(){

		if(anim3.any_on()){
			sound.play('locked');
			return;
		}

		sound.switch();
		sound.play('click');
		const tar_x=sound.on?367:322;
		anim3.add(objects.pref_sound_slider,{x:[objects.pref_sound_slider.x,tar_x,'linear']}, true, 0.1);

	},

	close(){

		//убираем контейнер
		anim3.add(objects.pref_cont,{x:[objects.pref_cont.x,-800,'linear']}, false, 0.2);
		anim3.add(objects.pref_footer_cont,{y:[objects.pref_footer_cont.y,450,'linear']}, false, 0.2);

	},

	switch_to_lobby(){

		this.close();

		//показываем лобби
		anim3.add(objects.cards_cont,{x:[800,0,'linear']}, true, 0.2);
		anim3.add(objects.lobby_footer_cont,{y:[450,objects.lobby_footer_cont.sy,'linear']}, true, 0.2);

	},

	switch_shirt(dir){

		if(dir) sound.play('swift');

		this.cur_style_id+=dir;

		if (this.cur_style_id>9){
			sound.play('locked')
			this.cur_style_id=9;
			return;
		}

		if (this.cur_style_id<0){
			sound.play('locked')
			this.cur_style_id=0;
			return;
		}

		objects.pref_conf_cards_btn.visible=this.cur_style_id!==my_data.cards_style_id;
		objects.pref_shirt.set_shirt(this.cur_style_id);

		//премиальные колоды
		if (this.cur_style_id>=5){
			const req_games=[0,0,0,0,0,1000,2000,3000,5000,10000][this.cur_style_id]

			if (my_data.games<req_games){
				objects.pref_premium_info.visible=true;
				objects.pref_premium_info.text=`Нужно сыграть ${req_games} онлайн игр для получения доступа`;
				objects.pref_conf_cards_btn.visible=false;
			}else{
				objects.pref_premium_info.visible=false;
			}
		}else{
			objects.pref_premium_info.visible=false;
		}

		const rand_suit = ['h','d','s','c'][hf.randIntInc(0,3)];
		const rand_val = ['6','7','8','9','10','J','Q','K','T'][hf.randIntInc(0,8)];
		objects.pref_open.set(rand_suit,rand_val);
		objects.pref_open.unshirt(this.cur_style_id);

	},

	ok_btn_down(){

		if(anim3.any_on()){
			sound.play('locked');
			return;
		}

		sound.play('click');
		this.switch_to_lobby();

	}

}

main_menu={

	async activate() {

		some_process.main_menu = this.process;
		anim3.add(objects.mb_cont,{x:[800,objects.mb_cont.sx,'easeInOutCubic']}, true, 1);
		if (!objects.game_title.visible)
			anim3.add(objects.game_title,{y:[-300,objects.game_title.sy,'easeInOutCubic']}, true, 1);
		objects.blique.visible=true
		objects.blique_mask.visible=true
	},

	process(d){
		
		objects.blique_mask.x+=d
		if (objects.blique_mask.x>3000)
			objects.blique_mask.x=-50

	},

	async close() {

		some_process.main_menu = function(){};
		objects.mb_cont.visible=false;
		anim3.add(objects.mb_cont,{x:[objects.mb_cont.x,800,'easeInOutCubic']}, false, 1);
		anim3.add(objects.game_title,{y:[objects.game_title.y,-300,'linear']}, false, 1);
		objects.blique.visible=false
		objects.blique_mask.visible=false
		//await anim3.add(objects.desktop,{alpha:[1,0]}, false, 0.6,'linear');
	},
	
	async pb_down () {

		if (anim3.any_on()|| objects.id_cont.visible === true) {
			sound.play('locked');
			return
		};

		sound.play('click');

		await this.close();
		lobby.activate();

	},

	async lb_button_down () {

		if (anim3.any_on()===true) {
			sound.play('locked');
			return
		};

		sound.play('click');

		await this.close();
		lb.show();

	},

	async rules_button_down () {

		if (anim3.any_on()) {
			sound.play('locked');
			return
		};

		sound.play('click');

		anim3.add(objects.rules,{scale_x:[0,0.666,'linear']}, true, 0.2);

	},

	rules_close_down() {

		if (anim3.any_on()) {
			sound.play('locked');
			return
		};

		sound.play('click');

		anim3.add(objects.rules,{scale_x:[0.666,0,'linear']}, false, 0.2);

	},

	async chat_button_down() {

		if (anim3.any_on()===true) {
			sound.play('locked');
			return
		};

		sound.play('click');

		await this.close();

		chat.activate();

	},


}

lb={

	cards_pos: [[370,10],[380,70],[390,130],[380,190],[360,250],[330,310],[290,370]],
	last_update:0,

	getRandomBrightTint(minBrightness = 200) {
		const range = 255 - minBrightness;
		const r = Math.floor(Math.random() * range) + minBrightness;
		const g = Math.floor(Math.random() * range) + minBrightness;
		const b = Math.floor(Math.random() * range) + minBrightness;
		
		return (r << 16) | (g << 8) | b;
	},

	show() {

		objects.bcg.texture=assets.lb_bcg;
		anim3.add(objects.lbCont,{alpha:[0,1,'linear']}, true, 0.5);

		//anim3.add(objects.lb_1_cont,{x:[-150, objects.lb_1_cont.sx,'easeOutBack']}, true, 0.5);
		//anim3.add(objects.lb_2_cont,{x:[-150, objects.lb_2_cont.sx,'easeOutBack']}, true, 0.5);
		//anim3.add(objects.lb_3_cont,{x:[-150, objects.lb_3_cont.sx,'easeOutBack']}, true, 0.5);
		//anim3.add(objects.lb_cards_cont,{x:[450, 0,'easeOutCubic']}, true, 0.5);

		//objects.lb_cards_cont.visible=true;
		//objects.lb_back_btn.visible=true;

		for (let i=0;i<7;i++) {
			objects.lb_cards[i].x=this.cards_pos[i][0];
			objects.lb_cards[i].y=i*62-3;
			objects.lb_cards[i].place.text=(i+4);
			const randTint=this.getRandomBrightTint(180)
			objects.lb_cards[i].bcgFrame.tint=randTint
			objects.lb_cards[i].name.tint=0xffffcc
		}

		if (Date.now()-this.last_update>120000){
			this.update();
			this.last_update=Date.now();
		}


	},

	close() {

		objects.lbCont.visible=false
		objects.bcg.texture=assets.bcg;

	},

	back_btn_down() {

		if (anim3.any_on()) {
			sound.play('locked');
			return
		};


		sound.play('close');
		this.close();
		main_menu.activate();

	},

	async update() {

		let leaders=await fbs.ref('players').orderByChild('rating').limitToLast(20).once('value');
		leaders=leaders.val();

		const top={
			0:{t_name:objects.lb_1_name,t_rating:objects.lb_1_rating,avatar:objects.lb_1_avatar},
			1:{t_name:objects.lb_2_name,t_rating:objects.lb_2_rating,avatar:objects.lb_2_avatar},
			2:{t_name:objects.lb_3_name,t_rating:objects.lb_3_rating,avatar:objects.lb_3_avatar},
		}

		for (let i=0;i<7;i++){
			top[i+3]={}
			top[i+3].t_name=objects.lb_cards[i].name
			top[i+3].t_rating=objects.lb_cards[i].rating
			top[i+3].avatar=objects.lb_cards[i].avatar
		}

		//создаем сортированный массив лидеров
		const leaders_array=[];
		for (const uid in leaders){

			const leader_data=leaders[uid];
			const leader_params={uid,name:leader_data.name, rating:leader_data.rating, pic_url:leader_data.pic_url};
			leaders_array.push(leader_params);
		};
		

		//сортируем....
		leaders_array.sort(function(a,b) {return b.rating - a.rating});

		
		//заполняем имя и рейтинг
		for (let place in top){
			const target=top[place];
			const leader=leaders_array[place];
			players_cache.update_params(leader.uid,leader);
			target.t_name.set2(leader.name,place>2?190:130);
			target.t_rating.text=leader.rating;
		}	
		
		//заполняем аватар		
		for (let i=0;i<10;i++){
			const leader=leaders_array[i];
			await players_cache.update(leader.uid,{source:'lb'});
			const target=top[i];
			target.avatar.set_texture(players_cache[leader.uid].texture)
		}

	}


}

snow={
	
	on:0,
	prv_time:0,
	
	init(){
		fbs.ref('snow/on').on('value', d=>snow.snow_event(d.val()))
	},

	send_start(minutes=3){
		if(!SERVER_TM){
			alert('NO SERVER_TM')
			return
		}
		fbs.ref('snow').set({tm:SERVER_TM+minutes*60000,on:1})

	},

	snow_event(on){
		if(on)
			this.start()
		else
			this.on=0
	},

	start(){
		this.on=1
		objects.snowflakes.forEach(s=>s.visible=false)
		objects.snow_cont.visible=true
		some_process.snow=function(d){snow.process(d)}
	},

	change_dir(snowflake){

		const ang=180+hf.randIntInc(-20,20);
		snowflake.dx=Math.sin(ang*0.01745);
		snowflake.dy=-Math.cos(ang*0.01745);

	},

	process(d){

		const cur_time=Date.now();
		if (cur_time-this.prv_time>500){

			this.prv_time=cur_time
						
			if(!this.on){				
				const any_vis=objects.snowflakes.some(s=>s.visible)
				if (!any_vis){
					objects.snow_cont.visible=false
					some_process.snow=function(){}
				}				
				return
			}

			//пытаемся добавить снежинку
			const sf=objects.snowflakes.find(s=>!s.visible)
			if (sf){

				sf.x=hf.randIntInc(0,800);
				sf.y=-30;
				sf.visible=true;

				sf.d_ang=(Math.random()*2-1)*0.15;
				sf.angle=hf.randIntInc(0,360);
				const size=Math.random()*2+1
				sf.speed=size*0.02;
				sf.scale_xy=size*0.25;
				sf.alpha=size/4;

				this.change_dir(sf);

			}

		}
		
		//движение снежинок
		for (let i=0;i<objects.snowflakes.length;i++){
			const sf=objects.snowflakes[i];
			if (!sf.visible) continue
			sf.x+=sf.dx*sf.speed*d
			sf.y+=sf.dy*sf.speed*d;
			sf.angle+=sf.d_ang*d;
			if (sf.y>480)
				sf.visible=false;
		}

	}

}

stickers={

	promise_resolve_send :0,
	promise_resolve_recive :0,

	show_panel() {

		//анимационное появление панели стикеров
		anim3.add(objects.stickers_cont,{y:[450, objects.stickers_cont.sy,'easeOutBack']}, true, 0.2);

	},

	hide_panel() {

		//game_res.resources.close.sound.play();

		if (objects.stickers_cont.ready===false)
			return;
		
		sound.play('close')

		//анимационное появление панели стикеров
		anim3.add(objects.stickers_cont,{y:[objects.stickers_cont.sy, -450,'easeInBack']}, false, 0.2);

	},

	async send(id) {

		if (objects.big_msg_cont.visible === true || objects.req_cont.visible === true || objects.stickers_cont.ready===false) {
			return;
		}

		if (this.promise_resolve_send!==0)
			this.promise_resolve_send("forced");

		this.hide_panel();

		fbs.ref('inbox/'+opp_data.uid).set({sender:my_data.uid,message:"MSG",tm:Date.now(),data:id});
		pmsg.add({t:'Стикер отправлен сопернику'})

		//показываем какой стикер мы отправили
		//objects.sent_sticker_area.texture=assets['sticker_texture_'+id];
		//await anim3.add(objects.sent_sticker_area,{alpha:[0, 0.5]}, true, 0.5,'linear');

		let res = await new Promise((resolve, reject) => {
				stickers.promise_resolve_send = resolve;
				setTimeout(resolve, 2000)
			}
		);

		if (res === "forced")
			return;

		//await anim3.add(objects.sent_sticker_area,{alpha:[0.5, 0]}, false, 0.5,'linear');
	},

	async receive(id) {


		if (this.promise_resolve_recive!==0)
			this.promise_resolve_recive("forced");

		//воспроизводим соответствующий звук
		sound.play('receive_sticker')

		objects.rec_sticker_area.texture=assets['sticker_texture_'+id];

		await anim3.add(objects.rec_sticker_area,{x:[-150, objects.rec_sticker_area.sx,'easeOutBack']}, true, 0.5);

		let res = await new Promise((resolve, reject) => {
				stickers.promise_resolve_recive = resolve;
				setTimeout(resolve, 2000)
			}
		);

		if (res === "forced")
			return;

		anim3.add(objects.rec_sticker_area,{x:[objects.rec_sticker_area.sx, -150,'easeInBack']}, false, 0.5);

	}

}

bg={
	
	sec_to_start:999,
	timer:0,
	i:0,
	on:0,
	btn_anim_timer:0,
	
	async activate(){
		
		this.on=1
		
		//анимация кнопки
		this.btn_anim_timer=setInterval(()=>{
			if (!objects.invite_waiting_anim.visible)
				anim3.add(objects.invite_waiting_anim,{x:[100, 230,'linear'],alpha:[1,0,'linear']},false,0.5);
		},2000)	
		
		//просто счетчик секунд
		this.i=0
					
		//обновляем все данные
		this.update_all()
		
		//сразу записываемся в игроки
		my_ws.safe_send({cmd:'set_no_event',path:'bg/p/'+my_data.uid,val:'TMS'})
		
		this.timer=setInterval(()=>{
			this.process()
		},1000)	
		
	},
	
	async update_all(){
		
		//console.log('update_all')
		const bg_data=await my_ws.get('bg')
		this.update_time(bg_data.t)
		this.update_players(bg_data.p)
		
	},	
	
	async update_time(inp_t){
		
		//console.log('update_time')
		const t=inp_t||await my_ws.get('bg/t')||999
		this.sec_to_start=t
		if(inp_t)
			this.draw_sec_to_start()
		
	},
	
	async update_players(inp_p){
		
		//console.log('update_players')
		const p=inp_p||await my_ws.get('bg/p')
		objects.invite_bg_players.text='Количество участников: '+Object.keys(p).length	
		
	},
	
	process(){
		
		//console.log('process_call',Date.now())
		
		this.sec_to_start--
		this.draw_sec_to_start()
		
		my_ws.safe_send({cmd:'set_no_event',path:'bg/p/'+my_data.uid,val:'TMS'})
		
		if (this.i===4||this.i===8)
			this.update_players()
		
		if (this.i===11){
			this.update_time()			
			this.i=0		
		}

		this.i++		
	},
	
	stop(){
		
		this.on=0
		clearInterval(this.timer)
		clearInterval(this.btn_anim_timer)
		my_ws.safe_send({cmd:'remove',path:'bg/p/'+my_data.uid})
	},	
	
	draw_sec_to_start(){		
	
		if (this.sec_to_start<0) this.sec_to_start=0
		
		const minutes = Math.floor(this.sec_to_start/60)
		const remainingSeconds = this.sec_to_start % 60
		const formattedMinutes = String(minutes)
		const formattedSeconds = String(remainingSeconds).padStart(2, '0')		
		objects.invite_rating.text=formattedMinutes+":"+formattedSeconds	
			
	}
	
}

lobby={

	state_tint :{},
	activated:false,
	rejected_invites:{},
	fb_cache:{},
	first_run:0,
	bot_on:1,
	on:0,
	global_players:{},
	req_hist:[],
	hide_inst_msg_timer:0,
	sec_befor_bg:0,
	INFO_MSG_ID:1,
	state_listener_on:0,
	state_listener_timeout:0,
	
	activate(room_to_go,bot_on) {

		//первый запуск лобби
		if (!this.activated){
			//расставляем по соответствующим координатам
			
			if (safe_ls('durak_info_checked'))
				objects.lobby_info_btn.alpha=0.2
			else
				objects.lobby_info_btn.alpha=1
			
			for(let i=0;i<objects.mini_cards.length;i++) {

				const iy=i%4;
				objects.mini_cards[i].y=50+iy*80;

				let ix;
				if (i>15) {
					ix=~~((i-16)/4)
					objects.mini_cards[i].x=815+ix*190;
				}else{
					ix=~~((i)/4)
					objects.mini_cards[i].x=15+ix*190;
				}
			}

			this.activated=true
			
			//это одноразовые сообщения
			let info_data=safe_ls('durak_info')
			if(!(info_data?.id===this.INFO_MSG_ID)){
				info_data={read:0,id:this.INFO_MSG_ID}
				safe_ls('durak_info',info_data)
			}
			objects.lobby_info_btn.alpha=info_data.read?0.25:1
			
		}

		//objects.bcg.texture=gres.lobby_bcg.texture;
		anim3.add(objects.cards_cont,{alpha:[0, 1,'linear']}, true, 0.1);
		anim3.add(objects.lobby_footer_cont,{y:[450, objects.lobby_footer_cont.sy,'linear']}, true, 0.1);
		anim3.add(objects.lobby_header_cont,{y:[-50, objects.lobby_header_cont.sy,'linear']}, true, 0.1);
		objects.cards_cont.x=0;
		this.on=1;

		//отключаем все карточки
		for(let i=0;i<objects.mini_cards.length;i++)
			objects.mini_cards[i].visible=false;

		//процессинг
		clearInterval(this.process_timer)
		this.process_timer=setInterval(()=>{
			this.process()
		},500)

		//добавляем карточку бота если надо
		if (bot_on!==undefined) this.bot_on=bot_on;
		this.starting_card=0;
		if (this.bot_on){
			this.starting_card=1;
			this.add_card_ai();
		}


		//определяем комнату
		room_to_go=this.get_room_to_go()
		if (ROOM_NAME!==room_to_go)
			this.change_room(room_to_go)
		
		//включаем прослушивание если надо
		if (!this.state_listener_on) this.connect()

		//удаляем таймаут слушателя комнаты
		clearTimeout(this.state_listener_timeout)
		
		this.players_list_updated(this.global_players)
		
		set_state({state:'o'})

	},

	pref_btn_down(){

		//если какая-то анимация
		if (anim3.any_on()) {
			sound.play('locked');
			return
		};

		sound.play('click');

		//подсветка
		objects.lobby_btn_hl.x=objects.lobby_pref_btn.x;
		objects.lobby_btn_hl.y=objects.lobby_pref_btn.y;
		anim3.add(objects.lobby_btn_hl,{alpha:[0,1,'ease3peaks']}, false, 0.25,false);

		//убираем контейнер
		anim3.add(objects.cards_cont,{x:[objects.cards_cont.x,800,'linear']}, false, 0.2);
		anim3.add(objects.pref_cont,{x:[-800,objects.pref_cont.sx,'linear']}, true, 0.2);

		//меняем футер
		anim3.add(objects.lobby_footer_cont,{y:[objects.lobby_footer_cont.y,450,'linear']}, false, 0.2);
		anim3.add(objects.pref_footer_cont,{y:[450,objects.pref_footer_cont.sy,'linear']}, true, 0.2);
		pref.activate();

	},

	players_list_updated(players) {

		//это столы
		let tables = {};

		//это свободные игроки
		let single = {};

		//конвертируем сокращенные данные начали 25.06.2025, нужно позже перейти полностью на сокращенный режим
		for (let uid in players){

			const player=players[uid]
			if (player.n)
				player.name=player.n
			if (player.r)
				player.rating=player.r
			if (player.s)
				player.state=player.s
			if (player.h)
				player.hidden=player.h||player.hidden //нужно изменить потом
			if (player.g)
				player.game_id=player.g
		}

		//удаляем инвалидных игроков
		for (let uid in players){
			const pdata=players[uid]

			if(!pdata.name||!pdata.rating||!pdata.state)
				delete players[uid];
		}

		//делаем дополнительный объект с игроками и расширяем id соперника
		let p_data = JSON.parse(JSON.stringify(players));

		//создаем массив свободных игроков и обновляем кэш
		for (let uid in players){

			const pdata=players[uid];

			//обновляем кэш с первыми данными
			players_cache.update_params(uid,pdata)

			if (pdata.state!=='p'&&!pdata.hidden)
				single[uid] = pdata.name;
		}

		//оставляем только тех кто за столом
		for (let uid in p_data)
			if (p_data[uid].state !== 'p')
				delete p_data[uid];

		//дополняем полными ид оппонента
		for (let uid in p_data) {
			const small_opp_id = p_data[uid].opp_id;
			//проходимся по соперникам
			for (let uid2 in players) {
				let s_id=uid2.substring(0,10);
				if (small_opp_id === s_id) {
					//дополняем полным id
					p_data[uid].opp_id = uid2;
				}
			}
		}

		//определяем столы
		for (let uid in p_data) {
			const opp_id = p_data[uid].opp_id;
			if (p_data[opp_id]) {
				if (uid === p_data[opp_id].opp_id && !tables[uid]) {
					tables[uid] = opp_id;
					delete p_data[opp_id];
				}
			}
		}

		//считаем сколько одиночных игроков и сколько столов
		const num_of_single = Object.keys(single).length;
		const num_of_tables = Object.keys(tables).length;
		const num_of_cards = num_of_single + num_of_tables;

		//если карточек слишком много то убираем столы
		if (num_of_cards > objects.mini_cards.length) {
			const num_of_tables_cut = num_of_tables - (num_of_cards - objects.mini_cards.length);
			const num_of_tables_to_cut = num_of_tables - num_of_tables_cut;

			//удаляем столы которые не помещаются
			const t_keys = Object.keys(tables);
			for (let i = 0 ; i < num_of_tables_to_cut ; i++) {
				delete tables[t_keys[i]];
			}
		}

		//убираем карточки пропавших игроков и обновляем карточки оставшихся
		for(let i=this.starting_card;i<objects.mini_cards.length;i++) {
			if (objects.mini_cards[i].visible === true && objects.mini_cards[i].type === 'single') {
				const card_uid = objects.mini_cards[i].uid;
				if (single[card_uid] === undefined)
					objects.mini_cards[i].visible = false;
				else
					this.update_existing_card({id:i, state:players[card_uid].state, rating:players[card_uid].rating, name:players[card_uid].name});
			}
		}

		//определяем новых игроков которых нужно добавить
		new_single = {};

		for (let p in single) {

			let found = 0;
			for(let i=0;i<objects.mini_cards.length;i++) {

				if (objects.mini_cards[i].visible === true && objects.mini_cards[i].type === 'single') {
					if (p ===  objects.mini_cards[i].uid) {
						found = 1;
					}
				}
			}

			if (found === 0)
				new_single[p] = single[p];
		}

		//убираем исчезнувшие столы (если их нет в новом перечне) и оставляем новые
		for(let i=this.starting_card;i<objects.mini_cards.length;i++) {

			if (objects.mini_cards[i].visible && objects.mini_cards[i].type === 'table') {

				const uid1 = objects.mini_cards[i].uid1;
				const uid2 = objects.mini_cards[i].uid2;

				let found = 0;

				for (let t in tables) {
					const t_uid1 = t;
					const t_uid2 = tables[t];
					if (uid1 === t_uid1 && uid2 === t_uid2) {
						delete tables[t];
						found = 1;
					}
				}

				if (found === 0)
					objects.mini_cards[i].visible = false;
			}
		}

		//размещаем на свободных ячейках новых игроков
		for (let uid in new_single)
			this.place_new_card({uid, state:players[uid].state, name : players[uid].name,  rating : players[uid].rating});

		//размещаем НОВЫЕ столы где свободно
		for (let uid in tables) {
			const name1=players[uid].name
			const name2=players[tables[uid]].name

			const rating1= players[uid].rating
			const rating2= players[tables[uid]].rating

			const game_id=players[uid].game_id;
			this.place_table({uid1:uid,uid2:tables[uid],name1, name2, rating1, rating2,game_id});
		}

	},

	add_card_ai() {

		const card=objects.mini_cards[0]

		//убираем элементы стола так как они не нужны
		card.rating_text1.visible = false;
		card.rating_text2.visible = false;
		card.avatar1.visible = false;
		card.avatar2.visible = false;
		card.avatar1_frame.visible = false;
		card.avatar2_frame.visible = false;
		card.table_rating_hl.visible = false;
		card.bcg.texture=assets.mini_player_card_ai;

		card.visible=true;
		card.uid='bot';
		card.name=card.name_text.text='Бот';
		
		card.type='bot'
		card.rating=1400;
		card.rating_text.text = card.rating;
		card.avatar.set_texture(assets.pc_icon);

		//также сразу включаем его в кэш
		if(!players_cache.bot){
			players_cache.bot={};
			players_cache.bot.name='Бот';
			players_cache.bot.rating=1400;
			players_cache.bot.texture=assets.pc_icon;
		}
	},

	get_state_texture(s,uid) {

		switch(s) {

			case 'o':
				return assets.mini_player_card;
			break;

			case 'b':
				return assets.mini_player_card_bot;
			break;

			case 'p':
				return assets.mini_player_card;
			break;

			case 'b':
				return assets.mini_player_card;
			break;

		}
	},

	place_table(params={uid1:0,uid2:0,name1: 'X',name2:'X', rating1: 1400, rating2: 1400,game_id:0}) {

		for(let i=this.starting_card;i<objects.mini_cards.length;i++) {

			const card=objects.mini_cards[i];

			//это если есть вакантная карточка
			if (card.visible) continue

			//устанавливаем цвет карточки в зависимости от состояния
			card.bcg.texture=this.get_state_texture(params.state);
			card.state=params.state;

			card.type = "table";

			card.bcg.texture = assets.mini_player_card_table;

			//присваиваем карточке данные
			//card.uid=params.uid;
			card.uid1=params.uid1;
			card.uid2=params.uid2;

			//убираем элементы свободного стола
			card.rating_text.visible = false;
			card.avatar.visible = false;
			card.avatar_frame.visible = false;
			card.avatar1_frame.visible = false;
			card.avatar2_frame.visible = false;
			card.name_text.visible = false;

			//Включаем элементы стола
			card.table_rating_hl.visible=true;
			card.rating_text1.visible = true;
			card.rating_text2.visible = true;
			card.avatar1.visible = true;
			card.avatar2.visible = true;
			card.avatar1_frame.visible = true;
			card.avatar2_frame.visible = true;
			//card.rating_bcg.visible = true;

			card.rating_text1.text = params.rating1
			card.rating_text2.text = params.rating2

			card.name1 = params.name1;
			card.name2 = params.name2;


			const a_tex1=players_cache[card.uid1].texture
			if (a_tex1)
				card.avatar1.set_texture(a_tex1)
			else
				players_cache.update(card.uid1)


			const a_tex2=players_cache[card.uid2].texture
			if (a_tex2)
				card.avatar2.set_texture(a_tex2)
			else
				players_cache.update(card.uid2)


			card.visible=true;
			card.game_id=params.game_id;

			return
		}

	},

	update_existing_card(params={id:0, state:'o' , rating:1400, name:''}) {

		//устанавливаем цвет карточки в зависимости от состояния( аватар не поменялись)
		const card=objects.mini_cards[params.id];
		card.bcg.texture=this.get_state_texture(params.state,card.uid);
		card.state=params.state;

		card.name_text.set2(params.name,105);
		card.rating=params.rating;
		card.rating_text.text=params.rating;
		card.visible=true;
	},

	place_new_card(params={uid:0, state: 'o', name:'X ', rating: rating}) {

		for(let i=this.starting_card;i<objects.mini_cards.length;i++) {

			//ссылка на карточку
			const card=objects.mini_cards[i];

			if (card.visible) continue

			//устанавливаем цвет карточки в зависимости от состояния
			card.bcg.texture=this.get_state_texture(params.state,params.uid);
			card.state=params.state;

			card.type = 'single';

			//присваиваем карточке данные
			card.uid=params.uid;

			//убираем элементы стола так как они не нужны
			card.rating_text1.visible = false
			card.rating_text2.visible = false
			card.avatar1.visible = false
			card.avatar2.visible = false
			card.avatar1_frame.visible = false
			card.avatar2_frame.visible = false
			card.table_rating_hl.visible=false

			//включаем элементы одиночной карточки
			card.rating_text.visible = true
			card.avatar.visible = true
			card.avatar_frame.visible = true
			card.name_text.visible = true

			card.name=params.name
			card.name_text.set2(params.name,105)
			card.rating=params.rating
			card.rating_text.text=params.rating

			card.visible=true

			const a_tex=players_cache[card.uid].texture
			if (a_tex)
				card.avatar.set_texture(a_tex)
			else
				players_cache.update(card.uid)

			//console.log(`новая карточка ${i} ${params.uid}`)
			return;
		}

	},

	cache_updated(uid,pdata){

		for (const card of objects.mini_cards){
			if (!card.visible) continue

			if (card.type==='single')
				if (card.uid===uid)
					card.avatar.set_texture(pdata.texture)

			if (card.type==='table'){
				if (card.uid1===uid)
					card.avatar1.set_texture(pdata.texture)

				if (card.uid2===uid)
					card.avatar2.set_texture(pdata.texture)
			}
		}
		
		
		//обновляем сообщение
		if(objects.inst_msg_cont.visible&&objects.inst_msg_cont.uid===uid)
			objects.inst_msg_avatar.set_texture(pdata.texture||PIXI.Texture.WHITE)
	},

	card_down(card_id) {

		const card=objects.mini_cards[card_id]
		
		if (card.type==='table')
			this.show_table_dlg(card)
			
		if (card.type==='single')
			this.show_invite_dlg(card.uid)
			
		if (card.type==='bot')
			this.show_invite_dlg('bot')
			
		if (card.type==='blind_game')
			this.show_invite_dlg('blind_game')
			
		/*if (objects.mini_cards[card_id].type === 'bot')
			this. (card_id);
		
		if (objects.mini_cards[card_id].type === 'single')
			this.show_invite_dialog(card_id);

		if (objects.mini_cards[card_id].type === 'table')
			this.show_table_dialog(card_id);*/

	},
		
	show_invite_dlg(uid) {

		anim3.add(objects.invite_cont,{x:[800, objects.invite_cont.sx,'linear']}, true, 0.15);

		sound.play('click')
		
		//очищаем ожидание на всякий случай
		if (bg.on) bg.stop()
		

		if(uid==='bot'){
		
			objects.invite_avatar.set_texture(assets.pc_icon)
			objects.invite_feedback.visible=true
			objects.fb_delete_btn.visible=false
			objects.invite_waiting_anim.visible=false
			objects.invite_btn.visible=true
			objects.invite_name.text='Бот'
			objects.invite_rating.text='1400'
			objects.invite_no_close.visible=false
			objects.invite_rating.visible=true
			objects.invite_bg_players.visible=false
			this.show_feedbacks(uid)
			objects.invite_btn.texture=assets.invite_btn
			objects.invite_btn.pointerdown=()=>{
				if (anim3.any_on()) return
				lobby.close()
				sp_game.activate('master')
			}
			return
		}
		
		if(uid==='blind_game'){
		
			objects.invite_avatar.set_texture(assets.blind_game_icon)
			objects.invite_name.text='Слепая игра'
			objects.invite_feedback.visible=false
			objects.fb_delete_btn.visible=false
			objects.invite_btn.visible=true
			objects.invite_waiting_anim.visible=false
			objects.invite_no_close.visible=false
			objects.invite_rating.visible=false
			objects.invite_bg_players.visible=false
			objects.invite_btn.texture=assets.invite_blind_img
			
			//проверка штрафа за отказ в игре
			const bg_next_time=safe_ls('domino_bg_stop')||0
			const tm=Date.now()
			if (tm<bg_next_time){
				objects.invite_btn.visible=false
				objects.invite_name.text='Слепая игра недосупна'
				return
			}
						
			//нажатие кнопки
			objects.invite_btn.pointerdown=()=>{				
				
				if (anim3.any_on()) return
				if (bg.on) return
				objects.invite_btn.texture=assets.invite_wait_img	
				objects.invite_no_close.visible=true
				objects.invite_rating.visible=true
				objects.invite_bg_players.visible=true
				
				//получаем данные и включаем отсчет
				bg.activate()		
				
			}
			return
		}
		
		if(uid){
			
			objects.invite_avatar.set_texture(players_cache[uid].texture)
			objects.invite_name.text=players_cache[uid].name
			objects.invite_rating.text=players_cache[uid].rating
			this.show_feedbacks(uid)
			objects.invite_feedback.visible=true
			objects.invite_waiting_anim.visible=false		
			objects.invite_btn.visible=true
			objects.invite_btn.texture=assets.invite_btn
			objects.invite_no_close.visible=false
			objects.invite_rating.visible=true
			objects.invite_bg_players.visible=false
			
			objects.invite_btn.visible=uid!==my_data.uid
			objects.fb_delete_btn.visible=uid===my_data.uid
						
			//слишком частые приглашения, удаляем старые данные
			const tm=Date.now();
			this.req_hist = this.req_hist.filter(item=>item.tm>tm-60000);
			if (this.req_hist.filter(item=>item.uid===uid).length>3) objects.invite_btn.visible=false
						
			//если мы в списке игроков которые нас недавно отврегли
			if (this.rejected_invites[uid] && tm-this.rejected_invites[uid]<60000) objects.invite_btn.visible=false
				
			objects.invite_btn.pointerdown=()=>{
				if (anim3.any_on()||objects.invite_btn.texture===assets.invite_wait_img) return
				sound.play('click')
				objects.invite_btn.texture=assets.invite_wait_img
				fbs.ref(`inbox/${uid}`).set({sender:my_data.uid,message:'INV',tm:Date.now()})
				pending_player=uid
				const tm=Date.now()
				this.req_hist.push({uid:pending_player,tm})
			}		
		}		
	},
	
	async show_invite_dlg_from_chat(uid) {
				
		if (anim3.any_on() || pending_player!=='') return
		this.show_invite_dlg(uid)	
		
	},
	
	close_invite_dialog() {

		sound.play('click');

		//очищаем ожидание на всякий случай
		if (bg.on) bg.stop()

		if (!objects.invite_cont.visible) return;

		//отправляем сообщение что мы уже не заинтересованы в игре
		if (pending_player!=='') {
			fbs.ref('inbox/'+pending_player).set({sender:my_data.uid,message:"INV_REM",tm:Date.now()});
			pending_player='';
		}

		anim3.add(objects.invite_cont,{x:[objects.invite_cont.x, 800,'linear']}, false, 0.15);
	},

	show_table_dlg(card) {


		//если какая-то анимация или открыт диалог
		if (anim3.any_on() || pending_player!=='') {
			sound.play('locked');
			return
		};

		sound.play('click');
		//закрываем диалог стола если он открыт
		if(objects.invite_cont.visible) this.close_invite_dialog();

		anim3.add(objects.td_cont,{x:[800, objects.td_cont.sx,'linear']}, true, 0.1);

		objects.td_cont.card=card;

		objects.td_avatar1.set_texture(players_cache[card.uid1].texture);
		objects.td_avatar2.set_texture(players_cache[card.uid2].texture);

		objects.td_rating1.text = card.rating_text1.text;
		objects.td_rating2.text = card.rating_text2.text;

		objects.td_name1.set2(card.name1, 240);
		objects.td_name2.set2(card.name2, 240);

	},

	close_table_dialog() {
		sound.play('click');
		anim3.add(objects.td_cont,{x:[objects.td_cont.x, 800,'linear']}, false, 0.1);
	},

	fb_delete_down(){

		objects.fb_delete_btn.visible=false;
		
		my_ws.safe_send({cmd:'remove',path:'fb/'+my_data.uid})
		this.fb_cache[my_data.uid].fb_obj={0:['***нет отзывов***',999,' ']};
		this.fb_cache[my_data.uid].tm=Date.now();
		objects.feedback_records.forEach(fb=>fb.visible=false);

		pmsg.add({t:'Отзывы удалены'})

	},

	async show_feedbacks(uid) {

		//получаем фидбэки сначала из кэша, если их там нет или они слишком старые то загружаем из фб
		let fb_obj;
		if (!this.fb_cache[uid] || (Date.now()-this.fb_cache[uid].tm)>120000) {

			fb_obj =await my_ws.get('fb/' + uid)

			//сохраняем в кэше отзывов
			this.fb_cache[uid]={}
			this.fb_cache[uid].tm=Date.now()
			if (fb_obj){
				this.fb_cache[uid].fb_obj=fb_obj;
			}else{
				fb_obj=[{nofb:1}];
				this.fb_cache[uid].fb_obj=fb_obj;
			}

			//console.log('загрузили фидбэки в кэш')

		} else {
			fb_obj =this.fb_cache[uid].fb_obj;
			//console.log('фидбэки из кэша ,ура')
		}

		//сортируем отзывы по дате
		fb_obj.sort(function(a,b) {
			return b.tm-a.tm
		});

		//сначала убираем все фидбэки
		objects.feedback_records.forEach(fb=>fb.visible=false)

		let prv_fb_bottom=0;
		const fb_cnt=Math.min(fb_obj.length,objects.feedback_records.length);
		for (let i = 0 ; i < fb_cnt;i++) {
			const fb_place=objects.feedback_records[i];

			//устанаваем отзыв
			fb_place.set(fb_obj[i])

			const fb_height=fb_place.text.textHeight*0.95
			const fb_end=prv_fb_bottom+fb_height

			//если отзыв будет выходить за экран то больше ничего не отображаем
			const fb_end_abs=fb_end+objects.invite_cont.y+objects.invite_feedback.y
			if (fb_end_abs>450) return;

			fb_place.visible=true
			fb_place.y=prv_fb_bottom
			prv_fb_bottom+=fb_height
		}

	},

	async close() {

		if (objects.invite_cont.visible === true)
			this.close_invite_dialog();

		if (objects.td_cont.visible === true)
			this.close_table_dialog();
		
		//отключаем таймер
		if (bg.on) bg.stop()

		clearInterval(this.process_timer)

		if (objects.pref_cont.visible)
			pref.close();

		//плавно все убираем
		anim3.add(objects.cards_cont,{alpha:[1, 0,'linear']}, false, 0.1);
		anim3.add(objects.lobby_footer_cont,{y:[ objects.lobby_footer_cont.y,450,'linear']}, false, 0.2);
		anim3.add(objects.lobby_header_cont,{y:[objects.lobby_header_cont.y,-50,'linear']}, false, 0.2);

		//больше ни ждем ответ ни от кого
		pending_player=""
		this.on=0
		
		//отписываемся от изменений состояний пользователей через 30 секунд
		this.state_listener_timeout=setTimeout(()=>{
			this.disconnect();
		},30000);

	},

	async inst_message(data){
		
		clearTimeout(this.hide_inst_msg_timer)

		//когда ничего не видно не принимаем сообщения
		if(!objects.cards_cont.visible) return

		await players_cache.update(data.uid)

		sound.play('inst_msg');
		anim3.add(objects.inst_msg_cont,{alpha:[0, 1,'linear']},true,0.4,false);
		objects.inst_msg_avatar.texture=players_cache[data.uid].texture||PIXI.Texture.WHITE;
		objects.inst_msg_text.set2(data.msg,290);
		objects.inst_msg_cont.tm=Date.now()
		
		this.hide_inst_msg_timer=setTimeout(()=>{
			anim3.add(objects.inst_msg_cont,{alpha:[1, 0,'linear']},false,0.4)
		},7000)
	},

	get_room_to_go(){
		
		//return 'states6'
				
		//московское время и ночная комната
		if (SERVER_TM){
			const msk_hour=+new Date(SERVER_TM).toLocaleString('en-US', {timeZone: 'Europe/Moscow',hour:'numeric',hourCycle:'h23'})
			if (msk_hour>=0&&msk_hour<6)
				return 'statesNIGHT'
		}		
		
		//номер комнаты в зависимости от рейтинга игрока
		const rooms_bins=[0,1339,1400,1471,1549,9999]
		for (let i=1;i<rooms_bins.length;i++){
			const f=rooms_bins[i-1];
			const t=rooms_bins[i];
			if (my_data.rating>f&&my_data.rating<=t)
				return 'states'+i
		}
		return 'states1'

	},

	disconnect(){		
		console.log('lobby disconnected')
		this.global_players={}
		if(ROOM_NAME)
			fbs.ref(ROOM_NAME).off()
		this.state_listener_on=0
	},

	connect(){

		console.log('lobby connected');
		fbs.ref(ROOM_NAME).on('child_changed', snapshot => {
			const val=snapshot.val()
			//console.log('child_changed',snapshot.key,val,JSON.stringify(val).length)
			this.global_players[snapshot.key]=val;
			lobby.players_list_updated(this.global_players);
		});
		fbs.ref(ROOM_NAME).on('child_added', snapshot => {
			const val=snapshot.val()
			//console.log('child_added',snapshot.key,val,JSON.stringify(val).length)
			this.global_players[snapshot.key]=val;
			lobby.players_list_updated(this.global_players);
		});
		fbs.ref(ROOM_NAME).on('child_removed', snapshot => {
			const val=snapshot.val()
			//console.log('child_removed',snapshot.key,val,JSON.stringify(val).length)
			delete this.global_players[snapshot.key];
			lobby.players_list_updated(this.global_players);
		});

		fbs.ref(ROOM_NAME+'/'+my_data.uid).onDisconnect().remove()
		this.state_listener_on=1

	},
	
	change_room(new_room){
		
		this.disconnect()
		if(ROOM_NAME)
			fbs.ref(ROOM_NAME+'/'+my_data.uid).remove()
		ROOM_NAME=new_room
		this.connect()
		
		//создаем заголовки
		const room_desc='КОМНАТА #'+ROOM_NAME.slice(6)
		objects.t_room_name.text=room_desc	
		
		set_state({state:'o'})
	},

	process(){
		
		//objects.mini_cards[0].type='blind_game'
		//return
		
		//проверка слепой игры
		if (my_data.rating<1600) return
		if (!SERVER_TM) return

		const card0=objects.mini_cards[0]
		const msk_hour=+new Date(SERVER_TM).toLocaleString('en-US', {timeZone: 'Europe/Moscow',hour:'numeric',hourCycle:'h23'})
		const bg_time=msk_hour===18||msk_hour===19
		
		if (card0.type==='bot'&&bg_time){
			card0.type='blind_game'
			card0.avatar.set_texture(assets.blind_game_icon)
			card0.rating_text.visible=false
			card0.name_text.text='Слепая\nигра'
		}
		
		if (card0.type==='blind_game'&&!bg_time){
			card0.type='bot'
			card0.avatar.set_texture(assets.pc_icon)
			card0.rating_text.visible=true
			card0.name_text.text='Бот'
		}

	},

	async blind_game_call(data){
	
		if (!bg.on) return
		
		//закрываем меню и начинаем игру
		await lobby.close();

		opp_data.uid=data.opp_uid
		
		//обновляем данные соперника
		await players_cache.update(data.opp_uid)
		
		game_id=+data.s
		mp_game.activate(data.r?'master':'slave',data.s,1)
		
	},

	wheel_event(dir) {

	},

	rejected_invite(msg) {

		this.rejected_invites[pending_player]=Date.now();
		pending_player="";
		this.close_invite_dialog();
		if(msg==='REJECT_ALL')
			big_msg.show({t1:'Соперник пока не принимает приглашения.'});
		else
			big_msg.show({t1:'Соперник отказался от игры. Повторить приглашение можно через 1 минуту.',t2:'---'});
	},

	async accepted_invite(seed) {

		//убираем запрос на игру если он открыт
		req_dialog.hide();

		//фиксируем айди соперника
		opp_data.uid=pending_player;

		//закрываем меню и начинаем игру
		await lobby.close();
		mp_game.activate('master',seed);

	},

	chat_btn_down(){
		if (anim3.any_on()) {
			sound.play('locked');
			return
		};

		sound.play('click');

		//подсветка
		objects.lobby_btn_hl.x=objects.lobby_chat_btn.x;
		objects.lobby_btn_hl.y=objects.lobby_chat_btn.y;
		anim3.add(objects.lobby_btn_hl,{alpha:[0,1,'ease3peaks']}, false, 0.25,false);

		this.close();
		chat.activate();

	},

	async lb_btn_down() {

		if (anim3.any_on()===true) {
			sound.play('locked');
			return
		};

		sound.play('click');

		//подсветка
		objects.lobby_btn_hl.x=objects.lobby_lb_btn.x;
		objects.lobby_btn_hl.y=objects.lobby_lb_btn.y;
		anim3.add(objects.lobby_btn_hl,{alpha:[0,1,'ease3peaks']}, false, 0.25,false);


		await this.close();
		lb.show();
	},

	list_btn_down(dir){

		if (anim3.any_on()===true) {
			sound.play('locked');
			return
		};

		sound.play('click');
		const cur_x=objects.cards_cont.x;
		const new_x=cur_x-dir*800;


		//подсветка
		const tar_btn={'-1':objects.lobby_left_btn,'1':objects.lobby_right_btn}[dir];
		objects.lobby_btn_hl.x=tar_btn.x;
		objects.lobby_btn_hl.y=tar_btn.y;
		anim3.add(objects.lobby_btn_hl,{alpha:[0,1,'ease3peaks']}, false, 0.25,false);


		if (new_x>0 || new_x<-800) {
			sound.play('locked');
			return
		}

		anim3.add(objects.cards_cont,{x:[cur_x, new_x,'easeInOutCubic']},true,0.2);
	},

	async back_btn_down () {

		if (anim3.any_on()===true) {
			sound.play('locked');
			return
		};

		sound.play('click');

		await this.close();
		main_menu.activate();

	},

	info_btn_down(){

		if (anim3.any_on()) {
			sound.play('locked');
			return
		};
		sound.play('click');
		safe_ls('durak_info',{read:1,id:this.INFO_MSG_ID})
		anim3.add(objects.info_cont,{alpha:[0,1,'linear']}, true, 0.25);

	},

	info_close_down(){

		if (anim3.any_on()) {
			sound.play('locked');
			return
		};
		sound.play('close');

		anim3.add(objects.info_cont,{alpha:[1,0,'linear']}, false, 0.25);

	}

}

players_cache={

	on:0,
	loading:{},
	pending:{},
	
	async update(uid,params={}){

		//ссылка на игрока
		this[uid]||={}
		const player=this[uid]

		if (this.loading[uid] || this.pending[uid]) return
		
		this.pending[uid] = 1
	
		while(Object.keys(this.loading).length>6){
			console.log('Много загрузок, ждем...')
			await new Promise(r => setTimeout(r, hf.randIntInc(400,800)));
		}
	
		delete this.pending[uid];
		this.loading[uid]=1		

		//загружаем имя если нет данных
		if (!player.name) {
			console.log(`загружаем name для ${uid}, заявитель ${params.source}`)
			player.name=await fbs_once('players/'+uid+'/name')
		}

		//загружаем картинку если нет данных
		if (!player.pic_url) {
			console.log(`загружаем pic_url для ${uid} ${player.name}, заявитель ${params.source}`)
			player.pic_url=await fbs_once('players/'+uid+'/pic_url')
		}

		//загружаем рейтинг если нет данных
		if (!player.rating||params.rating) {
			console.log(`загружаем rating для ${uid} ${player.name}, заявитель ${params.source}`)
			player.rating=await fbs_once('players/'+uid+'/rating')
		}

		//загружаем аватар если нет данных
		if (!player.texture) {
			console.log(`загружаем texture для ${uid} ${player.name}, заявитель ${params.source}`)
			player.texture=await this.my_texture_from(player.pic_url)
		}

		//переносим в req_dialog
		//req_dialog.cache_updated(uid,player)

		//переносим в чат
		chat.cache_updated(uid,player)

		//переносим в чат
		lobby.cache_updated(uid,player)

		//в турнир
		//trnm.cache_updated(uid,player)

		//в игру
		//game.cache_updated(uid,player)

		delete this.loading[uid]

	},

	get_pdata(uid){

		if (!this[uid]) return 0
		if (!this[uid].texture) return 0
		return this[uid]
	},

	update_params(uid,params){

		//ссылка на игрока
		this[uid]||={}
		const player=this[uid]

		//загружаем картинку если нет данных
		if (params.pic_url)
			player.pic_url=params.pic_url

		//загружаем имя если нет данных
		if (params.name)
			player.name=params.name

		//загружаем рейтинг если нет данных
		if (params.rating)
			player.rating=params.rating

	},

	my_texture_from(pic_url){

		const white_tex = PIXI.Texture.WHITE;

		if (!pic_url) return white_tex
		
		// Handle multiavatar
		if (pic_url.includes('mavatar')) pic_url = multiavatar(pic_url)
		
		return new Promise(res => {
			const timeout = setTimeout(() => {
			console.log('Timeout to load: ', pic_url);
			res(white_tex);
		}, 3000);

		PIXI.Texture.fromURL(pic_url).then(t => {
				clearTimeout(timeout);
				res(t||white_tex);
			})
			.catch((error) => {
				clearTimeout(timeout);
				console.error('Failed to load texture:', error);
				res(white_tex);
			});
		});
	},

	async update_avatar_forced(uid, pic_url){

		const player=this[uid];
		if(!player) alert('Не загружены базовые параметры '+uid);

		if(pic_url==='https://vk.com/images/camera_100.png')
			pic_url='https://akukamil.github.io/domino/vk_icon.png';

		//сохраняем
		player.pic_url=pic_url;

		//загружаем и записываем текстуру
		if (player.pic_url) player.texture=await this.my_texture_from(player.pic_url);

	},

}

auth={

	load_script(src) {
	  return new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.type = 'text/javascript'
        script.onload = () => resolve(1)
        script.onerror = () => resolve(0)
        script.src = src
        document.head.appendChild(script)
	  })
	},

	get_random_name(e_str) {

		let rnd_names = ['Gamma','Жираф','Зебра','Тигр','Ослик','Мамонт','Волк','Лиса','Мышь','Сова','Hot','Енот','Кролик','Бизон','Super','ZigZag','Magik','Alpha','Beta','Foxy','Fazer','King','Kid','Rock'];
		let chars = '+0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
		if (e_str !== undefined) {

			let e_num1 = chars.indexOf(e_str[0]) + chars.indexOf(e_str[1]) + chars.indexOf(e_str[2]) +	chars.indexOf(e_str[3]);
			e_num1 = Math.abs(e_num1) % (rnd_names.length - 1);
			let e_num2 = chars.indexOf(e_str[4]).toString()  + chars.indexOf(e_str[5]).toString()  + chars.indexOf(e_str[6]).toString() ;
			e_num2 = e_num2.substring(0, 3);
			return rnd_names[e_num1] + e_num2;

		} else {

			let rnd_num = hf.randIntInc(0, rnd_names.length - 1);
			let rand_uid = hf.randIntInc(0, 999999)+ 100;
			let name_postfix = rand_uid.toString().substring(0, 3);
			let name =	rnd_names[rnd_num] + name_postfix;
			return name;
		}

	},

	get_random_char() {

		const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
		return chars[hf.randIntInc(0,chars.length-1)];

	},

	get_random_uid_for_local (prefix) {

		let uid = prefix;
		for ( let c = 0 ; c < 12 ; c++ )
			uid += this.get_random_char();

		//сохраняем этот uid в локальном хранилище
		try {
			localStorage.setItem('durak_uid', uid);
		} catch (e) {alert(e)}

		return uid;

	},

	search_in_local_storage () {

		//ищем в локальном хранилище
		let local_uid = null;

		try {
			local_uid = localStorage.getItem('durak_uid');
		} catch (e) {alert(e)}

		if (local_uid !== null) return local_uid;

		return undefined;

	},

	replace_bad_letter(s){
		
		//убираем ё и Ё
		return s.replace(/ё/g, 'е').replace(/Ё/g, 'Е')
		
	},

	async init() {

		if (game_platform === 'YANDEX') {


			try {await this.load_script('https://yandex.ru/games/sdk/v2')} catch (e) {alert(e)};

			let _player;

			try {
				window.ysdk = await YaGames.init({});
				_player = await window.ysdk.getPlayer();
			} catch (e) { alert(e)};

			my_data.name = _player.getName()
			my_data.uid = _player.getUniqueID().replace(/\//g, "Z")
			my_data.orig_pic_url = _player.getPhoto('medium')
			my_data.auth_mode=+_player.isAuthorized()

			if (my_data.orig_pic_url === 'https://games-sdk.yandex.ru/games/api/sdk/v1/player/avatar/0/islands-retina-medium')
				my_data.orig_pic_url = 'mavatar'+my_data.uid;

			my_data.name = my_data.name || this.get_random_name(my_data.uid)
			my_data.name=this.replace_bad_letter(my_data.name)

			return;
		}

		if (game_platform === 'VK' || game_platform==='OK') {

			await this.load_script('https://unpkg.com/@vkontakte/vk-bridge/dist/browser.min.js')||await this.load_script(COM_URL+'/vkbridge.js');

			let _player;

			try {
				await vkBridge.send('VKWebAppInit');
				_player = await vkBridge.send('VKWebAppGetUserInfo');
			} catch (e) {alert(e)};

			my_data.name = _player.first_name + ' ' + _player.last_name;
			my_data.name=this.replace_bad_letter(my_data.name)
			my_data.uid = game_platform.toLowerCase()+_player.id;
			my_data.orig_pic_url = _player.photo_100;
			my_data.auth_mode=1;

			return;

		}

		if (game_platform === 'DEBUG') {

			my_data.name = my_data.uid = 'debug' + prompt('Отладка. Введите ID', 100);
			my_data.orig_pic_url = 'mavatar'+my_data.uid;
			my_data.auth_mode=0;
			return;
		}

		if (game_platform === 'UNKNOWN') {

			//если не нашли платформу
			alert('Неизвестная платформа. Кто Вы?')
			my_data.uid = this.search_in_local_storage() || this.get_random_uid_for_local('LS_');
			my_data.name = this.get_random_name(my_data.uid);
			my_data.orig_pic_url = 'mavatar'+my_data.uid;
			my_data.auth_mode=0;
		}

	}

}

top3={

	async activate(path){

		const top3=await my_ws.get(path||'day_top3')
		if(!top3) return
		const uids=Object.keys(top3)
		if (uids.length!==3) return

		const sorted_top3 = Object.entries(top3).sort((a, b) => b[1] - a[1])
		const ordered_uids = [sorted_top3[1][0], sorted_top3[0][0], sorted_top3[2][0]]

		await players_cache.update(ordered_uids[0])
		objects.day_top3_name1.set2(players_cache[ordered_uids[0]].name,145)

		await players_cache.update(ordered_uids[1])
		objects.day_top3_name2.set2(players_cache[ordered_uids[1]].name,145)

		await players_cache.update(ordered_uids[2])
		objects.day_top3_name3.set2(players_cache[ordered_uids[2]].name,145)


		objects.day_top3_avatar1.set_texture(players_cache[ordered_uids[0]].texture)
		objects.day_top3_avatar2.set_texture(players_cache[ordered_uids[1]].texture)
		objects.day_top3_avatar3.set_texture(players_cache[ordered_uids[2]].texture)

		objects.day_top3_lights1.text=top3[ordered_uids[0]]
		objects.day_top3_lights2.text=top3[ordered_uids[1]]
		objects.day_top3_lights3.text=top3[ordered_uids[2]]

		some_process.top3_anim=()=>{this.process()}
		sound.play('top3')
		anim3.add(objects.day_top3_cont, {alpha: [0, 1, 'linear']}, true, 0.5);


	},

	process(){

		objects.day_top3_sunrays.rotation+=0.01

	},

	close(){

		if (anim3.any_on()) {
			sound.play('locked')
			return
		}
		
		sound.play('close')
		anim3.add(objects.day_top3_cont, {alpha: [1, 0, 'linear']}, false, 0.25);


	}

}

function set_state(params) {

	if (params.state!==undefined)
		state=params.state;

	if (params.hidden!==undefined)
		hidden=+params.hidden;

	let small_opp_id="";
	if (opp_data.uid!==undefined)
		small_opp_id=opp_data.uid.substring(0,10);

	//fbs.ref(ROOM_NAME+'/'+my_data.uid).set({state:state,name:my_data.name, rating:my_data.rating, hidden:hidden, opp_id:small_opp_id});
	fbs.ref(ROOM_NAME+'/'+my_data.uid).set({s:state, n:my_data.name, r:my_data.rating, h:hidden, opp_id:small_opp_id, g:game_id});
}

function resize() {

    const vpw = document.body.clientWidth;  // Width of the viewport
    const vph = document.body.clientHeight; // Height of the viewport
    let nvw; // New game width
    let nvh; // New game height

    if (vph / vpw < M_HEIGHT / M_WIDTH) {
      nvh = vph;
      nvw = (nvh * M_WIDTH) / M_HEIGHT;
    } else {
      nvw = vpw;
      nvh = (nvw * M_HEIGHT) / M_WIDTH;
    }
    app.renderer.resize(nvw, nvh);
    app.stage.scale.set(nvw / M_WIDTH, nvh / M_HEIGHT);
}

state_setter={
	
	lastUpdate:0,
	pendingParams:{},
	updateTimer:0,
		
	trySet(params){
		
		const tm=Date.now()
		
		this.pendingParams = {...this.pendingParams,...params}
	
		if (!this.updateTimer){
			const tmSinceLastUpdate=tm-this.lastUpdate
			if (tmSinceLastUpdate<3000){				
				const delay=3000-tmSinceLastUpdate
				this.updateTimer=setTimeout(()=>{this.update('from_timer')},delay)
			}				
			else
				this.update()
		}			

	},
	
	update(t){
		
		const params=this.pendingParams
		if(!params) return
		
		this.lastUpdate=Date.now()
		this.updateTimer=0
		
		if (params.state) state=params.state
			
		sData={s:state,n:my_data.name,r:my_data.rating, tm:'TMS'}
		
		if (params.hidden) sData.h=1
		
		if (params.state==='p'){
			sData.opp_id=opp_data.uid.substring(0,10)||''		
			sData.g=game_id				
		}
		
		if(params.keep_alive)
			my_ws.ref(ROOM_NAME+'/'+my_data.uid).set_no_event(sData)
		else
			my_ws.ref(ROOM_NAME+'/'+my_data.uid).set(sData)
		
		this.pendingParams = {}
		
	}
	
	
}

tabvis={

	inactive_timer:0,
	sleep:0,

	change(){

		if (document.hidden){
			//start wait for
			this.inactive_timer=setTimeout(()=>{this.send_to_sleep()},120000);

		}else{

			if(this.sleep){
				my_ws.reconnect('wakeup');
				this.sleep=0;
			}

			clearTimeout(this.inactive_timer);
		}

		//my_log.add({e:'h',hidden : document.hidden,tm:Date.now()})
		state_setter.trySet({hidden : document.hidden});

	},

	send_to_sleep(){

		//console.log('погрузились в сон')
		this.sleep=1;
		if (lobby.on){
			lobby.close();
			main_menu.activate();
		}
		my_ws.send_to_sleep();
	}

}

main_loader={

	pre_load_list:0,

	divide_texture(t,frame_w,frame_h, names){
		
		const frames_x=t.width/frame_w
		const frames_y=t.height/frame_h
			
		if (typeof(names)==='string'){
			assets[names]=[]
			let i=0
			for (let y=0;y<frames_y;y++){
				for (let x=0;x<frames_x;x++){
					const rect=new PIXI.Rectangle(x*frame_w, y*frame_h, frame_w, frame_h)
					assets[names][i]=new PIXI.Texture(t.baseTexture, rect)
					i++
				}
			}			
		}else{
			
			let i=0
			for (let y=0;y<frames_y;y++){
				for (let x=0;x<frames_x;x++){
					const rect=new PIXI.Rectangle(x*frame_w, y*frame_h, frame_w, frame_h)
					assets[names[i]]=new PIXI.Texture(t.baseTexture, rect)
					i++
				}
			}			
		}
	},

	async load1(){
				

		const loader=new PIXI.Loader();		
		loader.add('pre_load_list',git_src+'pre_load_list.txt')

		await new Promise(res=>loader.load(res))
		
		//добавляем текстуры из листа загрузки
		this.pre_load_list=eval(loader.resources.pre_load_list.data)
		for (let i = 0; i < this.pre_load_list.length; i++)
			if (this.pre_load_list[i].class==='sprite'||this.pre_load_list[i].class==='image')
				loader.add(this.pre_load_list[i].name, git_src+'res/'+'common/'+ this.pre_load_list[i].name + "." +  this.pre_load_list[i].image_format);

		//добавляем шрифт
		loader.add('1',COM_URL+'/fonts/bahnschrift48/f.fnt');
		loader.add('2',COM_URL+'/fonts/bahnschrift48s/f.fnt');
		loader.add('bcg',git_src+'res/common/bcg.jpg');

		//добавляем основной загрузочный манифест
		loader.add('main_load_list',git_src+'main_load_list.txt')

		//загружаем
		await new Promise(res=>loader.load(res))
				
		//переносим все в ассеты
		for (const res_name in loader.resources){
			const res=loader.resources[res_name];
			assets[res_name]=res.texture||res.sound||res.data;
		}
		
		this.process_load_list(this.pre_load_list)
		
	},

	async load2(){

		const loader=new PIXI.Loader();

		//добавляем текстуры стикеров
		for (let i=0;i<16;i++)
			loader.add('sticker_texture_'+i, COM_URL+'/stickers/'+i+'.png');


		//добавляем из основного листа загрузки
		const load_list=eval(assets.main_load_list);
		for (let i = 0; i < load_list.length; i++)
			if (load_list[i].class==='sprite' || load_list[i].class==='image')
				loader.add(load_list[i].name, git_src+'res/RUS/' + load_list[i].name + "." +  load_list[i].image_format);

		loader.add('receive_sticker',git_src+'sounds/receive_sticker.mp3');
		loader.add('message',git_src+'sounds/message.mp3');
		loader.add('lose',git_src+'sounds/lose.mp3');
		loader.add('win',git_src+'sounds/win.mp3');
		loader.add('click',git_src+'sounds/click.mp3');
		loader.add('close',git_src+'sounds/close.mp3');
		loader.add('locked',git_src+'sounds/locked.mp3');
		loader.add('clock',git_src+'sounds/clock.mp3');
		loader.add('card',git_src+'sounds/card2.mp3');
		loader.add('card_take',git_src+'sounds/card.mp3');
		loader.add('confirm_dialog',git_src+'sounds/confirm_dialog.mp3');
		loader.add('move',git_src+'sounds/move.mp3');
		loader.add('done',git_src+'sounds/done.mp3');
		loader.add('razdacha',git_src+'sounds/razdacha.mp3');
		loader.add('swift',git_src+'sounds/swift.mp3');
		loader.add('inc_card',git_src+'sounds/inc_card.mp3');
		loader.add('take',git_src+'sounds/take.mp3');
		loader.add('keypress',git_src+'sounds/keypress.mp3');
		loader.add('online_message',git_src+'sounds/online_message.mp3');
		loader.add('inst_msg',git_src+'sounds/inst_msg.mp3');
		loader.add('top3',git_src+'sounds/top3.mp3');
		loader.add('chatMsg',git_src+'sounds/chatMsg.mp3');
		
		loader.add('cards_symbols_pack', git_src+'res/cards_designs/cards_symbols_pack.png');
		loader.add('cards_pack', git_src+'res/cards_designs/cards_pack.png');
		loader.add('gameBcg', git_src+'res/common/gameBcg.jpg');

		//прогресс
		loader.onProgress.add((l,res)=>{
			objects.loader_progress_mask.width =  objects.loader_progress_mask.base_width*l.progress*0.01;
			objects.t_loader_progress.text=Math.round(l.progress)+'%';
		});

		await new Promise(res=>loader.load(res))

		//переносим все в ассеты
		await new Promise(res=>loader.load(res))
		for (const res_name in loader.resources){
			const res=loader.resources[res_name];
			assets[res_name]=res.texture||res.sound||res.data;
		}

		//создаем ассеты стилей карт - сразу загружаем и масти и значения
		const cards_data=['6','7','8','9','10','J','Q','K','T','c','h','s','d']
		for (let s=0;s<5;s++){			
			const bt_values=assets.cards_symbols_pack.baseTexture
			assets['cards_symbols'+s]={};
			for (let c = 0;c < 13;c++) {
				const card_data=cards_data[c];
				const rect = new PIXI.Rectangle(c*90, s*90, 90, 90);
				assets['cards_symbols'+s][card_data]=new PIXI.Texture(bt_values, rect);
			}
		}

		this.divide_texture(assets.cards_pack,110,140,[
		'cards_shirt3','cards_shirt4','cards_shirt5','cards_shirt6','cards_shirt7','cards_shirt8','cards_shirt9',
		'cards_shirt1','cards_bcg0','cards_bcg5_1','cards_bcg6_1','cards_bcg7','cards_bcg8_1','cards_bcg9_1',
		'cards_shirt0','cards_shirt2','cards_bcg5_2','cards_bcg6_2','cards_bcg2','cards_bcg8_2','cards_bcg9_2'])


		this.divide_texture(assets.mini_cards_pack,300,135,['mini_player_card_ai','mini_player_card','mini_player_card_table','mini_player_card_bot','table_rating_hl'])


		anim3.add(objects.load_bar_cont,{alpha:[1,0,'linear']}, false, 0.5);

		this.process_load_list(load_list)

	},
	
	process_load_list(load_list){
		
		//создаем спрайты и массивы спрайтов и запускаем первую часть кода
		
		for (let i = 0; i < load_list.length; i++) {
			const obj_class = load_list[i].class;
			const obj_name = load_list[i].name;
			console.log('Processing: ' + obj_name)

			switch (obj_class) {
			case "sprite":
				objects[obj_name] = new PIXI.Sprite(assets[obj_name]);
				eval(load_list[i].code0);
				break;

			case "block":
				if (obj_name==='cells')
					console.log(load_list[i].code)
				eval(load_list[i].code0);
				break;

			case "cont":
				eval(load_list[i].code0);
				break;

			case "array":
				var a_size=load_list[i].size;
				objects[obj_name]=[];
				for (var n=0;n<a_size;n++)
					eval(load_list[i].code0);
				break;
			}
		}

		//обрабатываем вторую часть кода в объектах
		for (let i = 0; i < load_list.length; i++) {
			const obj_class = load_list[i].class;
			const obj_name = load_list[i].name;
			console.log('Processing: ' + obj_name)


			switch (obj_class) {
			case "sprite":
				eval(load_list[i].code1);
				break;

			case "block":
				eval(load_list[i].code1);
				break;

			case "cont":
				eval(load_list[i].code1);
				break;

			case "array":
				var a_size=load_list[i].size;
					for (var n=0;n<a_size;n++)
						eval(load_list[i].code1);	;
				break;
			}
		}

	}

}

async function define_platform_and_language() {

	let s = window.location.href;

	if (s.includes('app-id=194151')) {
		game_platform = 'YANDEX';
		return;
	}

	if (s.includes('vk_ok_app_id')||s.includes('vk_ok_user_id')) {
		game_platform = 'OK';
		return;
	}


	if (s.includes('vk.com')||s.includes('vk.ru')||s.includes('vk_app_id')) {
		game_platform = 'VK';	
		return;
	}

	if (s.includes('google_play')) {
		game_platform = 'GOOGLE_PLAY';
		return;
	}

	if (s.includes('192.168.')||s.includes('127.0.')) {
		game_platform = 'DEBUG';
		return;
	}

	game_platform = 'UNKNOWN';

}

async function init_game_env(l) {

	await define_platform_and_language()

	//получаем данные авторизации игрока
	await auth.init()

	//убираем надпись
	document.getElementById('loadingText').remove()
	
	//создаем приложение пикси и добавляем тень
	const dw=M_WIDTH/document.body.clientWidth;
	const dh=M_HEIGHT/document.body.clientHeight;
	const resolution=Math.max(dw,dh,1);
	const opts={width:800, height:450,antialias:false,resolution,autoDensity:true}
	app = new PIXI.Application(opts);
	const pixi_obj=document.body.appendChild(app.renderer.view)
	pixi_obj.style.boxShadow = "0 0 25px rgb(140, 150,150)";
	pixi_obj.style.outline = '1px solid rgb(165, 165, 185)';
	
	
	//изменение размера окна
	resize()
	window.addEventListener("resize", resize)	
	
	//инициируем файербейс
	if (firebase.apps.length===0) {
		firebase.initializeApp({
			apiKey: "AIzaSyBQUa5_8Y199x5xT91sZMsPoD59fOmKckU",
			authDomain: "durak-ca1cd.firebaseapp.com",
			databaseURL: "https://durak-ca1cd-default-rtdb.europe-west1.firebasedatabase.app",
			projectId: "durak-ca1cd",
			storageBucket: "durak-ca1cd.appspot.com",
			messagingSenderId: "985954923087",
			appId: "1:985954923087:web:ac332499e962122d28303a"
		});
	}

	//короткое обращение к файербейс
	fbs=firebase.database();

	//доп функция для текста битмап
	PIXI.BitmapText.prototype.set2=function(text,w){
		const t=this.text=text;
		for (i=t.length;i>=0;i--){
			this.text=t.substring(0,i)
			if (this.width<w) return;
		}
	}

	//доп функция для применения текстуры к графу
	PIXI.Graphics.prototype.set_texture=function(texture){

		if(!texture) return;

		// Calculate the scale to fit the texture to the circle's size
		const scaleX = this.w / texture.width;
		const scaleY = this.h / texture.height;

		// Create a new matrix for the texture
		const matrix = new PIXI.Matrix();

		// Scale and translate the matrix to fit the circle
		matrix.scale(scaleX, scaleY);
		const radius=this.w*0.5;
		this.clear();
		this.beginTextureFill({texture,matrix});
		this.drawCircle(radius, radius, radius);
		this.endFill();
	}

	//запускаем главный цикл
	main_loop.start();

	//загружаем ресурсы
	await main_loader.load1()
	await main_loader.load2()
	
	anim3.add(objects.id_cont,{y:[-200,objects.id_cont.sy,'easeOutBack']}, true, 0.5)
	
	some_process.main_menu = main_menu.process;

	//запускаем лупную анимацию
	some_process.loup_anim=function(d) {
		objects.id_loup.x=20*Math.sin(TM.s*10)+90;
		objects.id_loup.y=20*Math.cos(TM.s*10)+150;
	}

	//подключение сокета
	objects.id_log.text='Подключение к серверу my_ws...'
	await my_ws.init()
	
	//загружаем остальные данные
	objects.id_log.text='Запрос к Google... '
	const other_data = await fbs_once('players/'+my_data.uid)

	//это защита от неправильных данных
	my_data.rating = other_data?.rating || 1400
	my_data.games = other_data?.games || 0
	my_data.name = other_data?.name || my_data.name
	my_data.nick_tm = other_data?.nick_tm || 0
	my_data.avatar_tm = other_data?.avatar_tm || 0
	my_data.crystals = other_data?.crystals ?? 120
	my_data.c_prv_tm = other_data?.c_prv_tm ||0
	my_data.block_num = other_data?.block_num ||0
		
	my_data.cards_style_id = safe_ls('durak_cards_style_id') || 0
	my_data.vk_invite = safe_ls('durak_vk_invite') || 0
	my_data.vk_share = safe_ls('durak_vk_share') || 0
	my_data.energy=safe_ls('durak_energy')||0

	//правильно определяем аватарку
	if (other_data?.pic_url && other_data.pic_url.includes('mavatar'))
		my_data.pic_url=other_data.pic_url
	else
		my_data.pic_url=my_data.orig_pic_url

	//загружаем и получаем мои данные из кэша
	objects.id_log.text='Загрузка данных игрока... '
	players_cache.update_params(my_data.uid,{pic_url:my_data.pic_url,rating:my_data.rating,name:my_data.name});
	await players_cache.update(my_data.uid);

	//устанавливаем фотки в попап
	objects.id_avatar.set_texture(players_cache[my_data.uid].texture)
	objects.id_name.set2(my_data.name,150)
	objects.id_rating.text=my_data.rating;

	//подписываемся на почтовый ящик
	fbs.ref('inbox/'+my_data.uid).set({tm:Date.now()})
	fbs.ref('inbox/'+my_data.uid).on('value', data=>{process_new_message(data.val())})

	//обновляем базовые данные в файербейс так могло что-то поменяться
	await fbs.ref('players/'+my_data.uid).set({
		name:my_data.name,
		pic_url:my_data.pic_url,
		rating:my_data.rating,
		games:my_data.games,
		nick_tm:my_data.nick_tm,
		avatar_tm:my_data.avatar_tm,
		c_prv_tm:my_data.c_prv_tm,
		auth_mode:my_data.auth_mode,
		crystals:my_data.crystals,
		block_num:my_data.block_num,
		country:my_data.country||'',
		tm:firebase.database.ServerValue.TIMESTAMP,
		session_start:firebase.database.ServerValue.TIMESTAMP
	})

	//получаем серверное время
	SERVER_TM=await my_ws.get_tms() || await fbs_once('tm') 
	
	//новогодняя акция снег
	snow.init()

	//ИД моего клиента и сообщение для дубликатов (если не совпадет то выключаем)
	client_id = hf.randIntInc(10,999999)
	fbs.ref('inbox/'+my_data.uid).set({client_id,tm:Date.now()})

	//это событие когда меняется видимость приложения
	document.addEventListener('visibilitychange', function(){tabvis.change()})

	//событие ролика мыши в карточном меню
	window.addEventListener('wheel', (event) => {
		//lobby.wheel_event(Math.sign(event.deltaY));
		chat.wheel_event(Math.sign(event.deltaY));
	});
	window.addEventListener('keydown',function(event){keyboard.keydown(event.key)});

	//проверяем блокировку
	objects.id_log.text='Проверка ЧС... '
	my_data.blocked=await fbs_once('blocked/'+my_data.uid)||0

	//keep-alive сервис
	setInterval(()=>{keep_alive()}, 40000)

	//проверяем предыдущих вход
	pref.init()

	//контроль за присутсвием
	fbs.ref('.info/connected').on('value', snap => {
	  if (snap.val() === true) {
		connected = 1
	  } else {
		connected = 0
	  }
	  my_log.add({e:'connected',connected,tm:Date.now()})
	})

	//читаем и проверяем последних соперников
	mp_game.read_last_opps()

	//ждем загрузки чата
	objects.id_log.text='Загрузка общего чата... '
	await chat.init()
		
	//отображаем лидеров вчерашнего дня
	top3.activate()
	
	//одноразовое сообщение от админа
	if (other_data?.eval_code)
		eval(other_data?.eval_code)
	
	//убираем ИД контейнер
	some_process.loup_anim = function(){}
	anim3.add(objects.id_cont,{y:[objects.id_cont.sy, -200,'easeInBack']}, false, 0.5)

	//показыаем основное меню
	main_menu.activate()	

	//устанавливаем мой статус в онлайн
	set_state({state:'o'})
	
	if (game_platform==='YANDEX')
		window.ysdk.features.LoadingAPI?.ready()	

}

main_loop={
	

	lastTime:0,	
	
	start(fps){
	
		TM.ms = 0
		TM.s=0
		this.run(TM.ms)
		
	},
	
	run(t){		
		
		const delta = t - this.lastTime							
		const cap_delta = Math.min(delta,16.666)	
					
		TM.ms=t
		TM.s=TM.ms*0.001					
					
		anim3.process()

		//обрабатываем минипроцессы
		for (const key in some_process)
			some_process[key](cap_delta)

		app.renderer.render(app.stage)			
		
		this.lastTime = t
		requestAnimationFrame(main_loop.run.bind(this))	
		
	}	
	
}