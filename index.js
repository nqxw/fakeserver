(()=>{
/**
 * Fakeserver 2.6.0 by sy
 * Client-side guild chrome, vanity invite resolve, fake members (list+VC),
 * Sycord CustomProfile-compatible per-user badges/bio/banner/nitro/boost/tiered.
 */
var storage=vendetta.plugin.storage,logger=vendetta.logger,metro=vendetta.metro,ui=vendetta.ui||{},patcher=vendetta.patcher;
function log(){try{var a=["[Fakeserver]"];for(var i=0;i<arguments.length;i++)a.push(arguments[i]);if(logger&&logger.log)logger.log.apply(logger,a);}catch(_e){}}
function toast(m){try{if(ui.toasts&&ui.toasts.showToast)ui.toasts.showToast(String(m));}catch(_e){}log("toast:",m);}
function fbp(){try{if(metro.findByProps)return metro.findByProps.apply(metro,arguments);}catch(_e){}return null;}
function fbs(n){try{if(metro.findByStoreName)return metro.findByStoreName(n);}catch(_e){}return null;}
function fbn(n){
  try{if(metro.findByNameSingle)return metro.findByNameSingle(n);}catch(_e){}
  try{if(metro.findByName)return metro.findByName(n);}catch(_e){}
  try{if(metro.findByDisplayName)return metro.findByDisplayName(n);}catch(_e){}
  return null;
}
var unpatches=[],_profileCache=null,_profileCacheKey="",_badgeSources={},
    _fakeMemo={};
function pushPatch(u){if(typeof u==="function")unpatches.push(u);}
function unpatchAll(){
  for(var i=0;i<unpatches.length;i++){
    try{if(typeof unpatches[i]==="function")unpatches[i]();}catch(_e){}
  }
  unpatches=[];
}


var FLAG={STAFF:1,PARTNER:2,HYPESQUAD:4,BUG_HUNTER_1:8,BRAVERY:64,BRILLIANCE:128,BALANCE:256,EARLY_SUPPORTER:512,BUG_HUNTER_2:16384,DEV_VERIFIED:131072,MOD_ALUMNI:262144,ACTIVE_DEVELOPER:4194304};
var BADGES=[
  {k:"staff",flag:FLAG.STAFF,label:"Discord Staff",icon:"https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png"},
  {k:"partner",flag:FLAG.PARTNER,label:"Partnered Server Owner",icon:"https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png"},
  {k:"mod",flag:FLAG.MOD_ALUMNI,label:"Moderator Programs Alumni",icon:"https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png"},
  {k:"hypesquad",flag:FLAG.HYPESQUAD,label:"HypeSquad Events",icon:"https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png"},
  {k:"bravery",flag:FLAG.BRAVERY,label:"HypeSquad Bravery",icon:"https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png"},
  {k:"brilliance",flag:FLAG.BRILLIANCE,label:"HypeSquad Brilliance",icon:"https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png"},
  {k:"balance",flag:FLAG.BALANCE,label:"HypeSquad Balance",icon:"https://cdn.discordapp.com/badge-icons/3aa41de486fa12454c3761e8e223442e.png"},
  {k:"early",flag:FLAG.EARLY_SUPPORTER,label:"Early Supporter",icon:"https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png"},
  {k:"bughunter2",flag:FLAG.BUG_HUNTER_2,label:"Bug Hunter Level 2",icon:"https://cdn.discordapp.com/badge-icons/848f79194d4be5ff5f81505cbd0ce1e6.png"},
  {k:"bughunter1",flag:FLAG.BUG_HUNTER_1,label:"Bug Hunter Level 1",icon:"https://cdn.discordapp.com/badge-icons/2717692c7dca7289b35297368a940dd0.png"},
  {k:"verifieddev",flag:FLAG.DEV_VERIFIED,label:"Early Verified Bot Developer",icon:"https://cdn.discordapp.com/badge-icons/6df5892e0f35b051f8b61eace34f4967.png"},
  {k:"activedev",flag:FLAG.ACTIVE_DEVELOPER,label:"Active Developer",icon:"https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da12695d9.png"}
];
var SPECIAL={
  oldname:{label:"Old username",icon:"https://cdn.discordapp.com/badge-icons/6de6d34650760ba5551a79732e98ed60.png"},
  quest:{label:"Completed a quest",icon:"https://cdn.discordapp.com/badge-icons/7d9ae358c8c5e118768335dbe68b4fb8.png"},
  meadow:{label:"Last Meadow Online",icon:"https://cdn.discordapp.com/badge-icons/ca105ad9cfc8580c765101d17bbb2323.png"},
  orbs:{label:"Orbs — Apprentice",icon:"https://cdn.discordapp.com/badge-icons/83d8a1eb09a8d64e59233eec5d4d5c2d.png"},
  gift_patron:{label:"Gifting — Patron",icon:"https://cdn.discordapp.com/assets/content/5a2c578f82445956549c6454a2d65f8ba35b53f59120a4aa55855098ce5a653d.png"},
  gift_champion:{label:"Gifting — Champion",icon:"https://cdn.discordapp.com/assets/content/ac865fd339fbaa75d77278cd695936f168cd9b88dbbd72fdaeb76174bc0039d3.png"},
  gift_luminary:{label:"Gifting — Luminary",icon:"https://cdn.discordapp.com/assets/content/35885be90179a2b4cc4e29aaf1285fe561c837f037aa805df40e921fd8db4867.png"},
  gift_icon:{label:"Gifting — Icon",icon:"https://cdn.discordapp.com/assets/content/70b46c1ea400bc57e2d5ac937c70b7ef25599feb1c62d7817c257f19051f1460.png"},
  gift_hero:{label:"Gifting — Hero",icon:"https://cdn.discordapp.com/assets/content/779d517e251fd2f6c4d64b4bf5839ea20cc5e061a2f971c7811ab2486ccf4553.png"},
  gift_legendary:{label:"Gifting — Legendary",icon:"https://cdn.discordapp.com/assets/content/eb5ce89c01c7884a614b5be0ebadb0d86215b61b55c04a01d27cffb131b4a070.png"}
};
var GIFT_IDS=["gift_patron","gift_champion","gift_luminary","gift_icon","gift_hero","gift_legendary"];
var NITRO_LEVELS=[
  {label:"Nitro (0 months)",icon:"https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png"},
  {label:"Bronze (1 month)",icon:"https://cdn.discordapp.com/badge-icons/4f33c4a9c64ce221936bd256c356f91f.png"},
  {label:"Silver (3 months)",icon:"https://cdn.discordapp.com/badge-icons/4514fab914bdbfb4ad2fa23df76121a6.png"},
  {label:"Gold (6 months)",icon:"https://cdn.discordapp.com/badge-icons/2895086c18d5531d499862e41d1155a6.png"},
  {label:"Platinum (12 months)",icon:"https://cdn.discordapp.com/badge-icons/0334688279c8359120922938dcb1d6f8.png"},
  {label:"Diamond (24 months)",icon:"https://cdn.discordapp.com/badge-icons/0d61871f72bb9a33a7ae568c1fb4f20a.png"},
  {label:"Emerald (36 months)",icon:"https://cdn.discordapp.com/badge-icons/11e2d339068b55d3a506cff34d3780f3.png"},
  {label:"Ruby (60 months)",icon:"https://cdn.discordapp.com/badge-icons/cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4.png"},
  {label:"Opal (72 months)",icon:"https://cdn.discordapp.com/badge-icons/5b154df19c53dce2af92c9b61e6be5e2.png"}
];
var BOOST_ICONS=[
  "https://cdn.discordapp.com/badge-icons/51040c70d4f20a921ad6674ff86fc95c.png",
  "https://cdn.discordapp.com/badge-icons/0e4080d1d333bc7ad29ef6528b6f2fb7.png",
  "https://cdn.discordapp.com/badge-icons/72bed924410c304dbe3d00a6e593ff59.png",
  "https://cdn.discordapp.com/badge-icons/df199d2050d3ed4ebf84d64ae83989f8.png",
  "https://cdn.discordapp.com/badge-icons/996b3e870e8a22ce519b3a50e6bdd52f.png",
  "https://cdn.discordapp.com/badge-icons/991c9f39ee33d7537d9f408c3e53141e.png",
  "https://cdn.discordapp.com/badge-icons/cb3ae83c15e970e8f3d410bc62cb8b99.png",
  "https://cdn.discordapp.com/badge-icons/7142225d31238f6387d9f09efaa02759.png",
  "https://cdn.discordapp.com/badge-icons/ec92202290b48d0879b7413d2dde3bab.png"
];
var BOOST_LABELS=["1 Month","2 Months","3 Months","6 Months","9 Months","12 Months","15 Months","18 Months","24 Months"];
var TIER_ICONS={
  account_age:["https://cdn.discordapp.com/assets/content/8da9339b9d405f0194947e607c839b1bd43436211e5bf07fe7f4ce005578e9e4.png","https://cdn.discordapp.com/assets/content/1930d04a8a1d0aba6f97b19b7e7b87158ab154ebffd5468d6ada66671285968b.png"],
  streaming:["https://cdn.discordapp.com/assets/content/571a6f607289dfc034d5735ea020bb53f29e9d53dcc54ee852f9f070538ff73a.png","https://cdn.discordapp.com/assets/content/dd20ac476f0bb7ea9a553abc699c0d6b9854a3f802187e3bf9bf2e45c37a766a.png"],
  game_time:["https://cdn.discordapp.com/assets/content/c2844b37da74241525c1001c2ae5dd2719beb0095af8f88dcb35a37ceb0e1892.png","https://cdn.discordapp.com/assets/content/8a62ba720addf7584d3e7f82170104e6a2b35aea4aba5ffc7260cfd706f40c37.png"],
  game_variety:["https://cdn.discordapp.com/assets/content/cbd75cae9bca1c49b35eb0d9c189af4c8604b4f69a1de17ae550db9f03cbd371.png","https://cdn.discordapp.com/assets/content/4731855cd51c1d45fd14dc088b80815ea0562a353b48db369092019fbcb44ec7.png"]
};

function enabled(){try{return storage.enabled!==false;}catch(_e){return true;}}
function targetId(){try{return String(storage.guildId||"").trim();}catch(_e){return "";}}
function applyAllGuilds(){try{return !!storage.applyAll;}catch(_e){return false;}}
function vanityResolve(){try{return storage.vanityResolve!==false;}catch(_e){return true;}}
function vcEnabled(){try{return storage.vcEnabled===true;}catch(_e){return false;}}
function membersEnabled(){try{return storage.membersEnabled===true;}catch(_e){return false;}}
function profilesEnabled(){try{return storage.profilesEnabled===true;}catch(_e){return false;}}
function num(key){try{var v=storage[key];if(v==null||v==="")return null;var n=Number(String(v).replace(/,/g,""));return isFinite(n)?n:null;}catch(_e){return null;}}
function str(key){try{var v=storage[key];if(v==null||v==="")return null;return String(v);}catch(_e){return null;}}
function bool(key,def){try{if(storage[key]==null)return def;return !!storage[key];}catch(_e){return def;}}
function clampTier(n,lo,hi){if(n==null||!isFinite(n))return null;if(n<lo)return lo;if(n>hi)return hi;return Math.floor(n);}

function cfg(){
  return {
    members:num("members"),online:num("online"),boosts:num("boosts"),
    boostLevel:clampTier(num("boostLevel"),0,3),vanity:str("vanity"),name:str("name"),description:str("description"),
    guildIcon:str("guildIcon"),guildBanner:str("guildBanner"),guildSplash:str("guildSplash"),
    featureVerified:bool("featureVerified",false),featurePartnered:bool("featurePartnered",false),
    featureCommunity:bool("featureCommunity",false),featureDiscoverable:bool("featureDiscoverable",false),
    featureVanity:bool("featureVanity",false),featureBanner:bool("featureBanner",false),
    featureAnimatedBanner:bool("featureAnimatedBanner",false),featureAnimatedIcon:bool("featureAnimatedIcon",false)
  };
}
function shouldPatch(guildId){
  if(!enabled())return false;
  if(applyAllGuilds())return true;
  var t=targetId();return !!t&&String(guildId)===String(t);
}
function featureList(guild){
  var f=guild&&guild.features;if(!f)return [];
  if(Array.isArray(f))return f.slice();
  try{if(typeof f.has==="function")return Array.from(f);}catch(_e){}
  try{return Array.prototype.slice.call(f);}catch(_e){}
  return [];
}
function setFeat(list,name,on){var i=list.indexOf(name);if(on){if(i===-1)list.push(name);}else if(i!==-1)list.splice(i,1);}
/** Keep prototype so guild methods (isHub, etc.) stay callable — plain {} broke GuildChannelsList. */
function cloneGuild(guild){
  try{
    var proto=Object.getPrototypeOf(guild);
    var g=proto?Object.create(proto):{};
    try{Object.assign(g,guild);}catch(_e){
      for(var k in guild){try{g[k]=guild[k];}catch(__e){}}
    }
    return g;
  }catch(_e){
    try{return Object.assign({},guild);}catch(__e){return guild;}
  }
}
function featuresNeedPatch(c){
  return !!(c.featureVerified||c.featurePartnered||c.featureCommunity||c.featureDiscoverable||c.featureVanity||c.featureBanner||c.featureAnimatedBanner||c.featureAnimatedIcon||c.vanity||(c.boostLevel!=null&&c.boostLevel>=2));
}
function needsGuildObjectPatch(){
  var c=cfg();
  return !!(c.boosts!=null||c.boostLevel!=null||c.vanity||c.name||c.description||c.guildIcon||c.guildBanner||c.guildSplash||featuresNeedPatch(c));
}

var _fakeMemo={};
function cfgHash(){
  try{return JSON.stringify(cfg())+"|"+String(enabled())+"|"+String(applyAllGuilds())+"|"+targetId();}catch(_e){return String(Date.now());}
}
function applyFake(guild){
  if(!guild||!guild.id||!shouldPatch(guild.id))return guild;
  if(!needsGuildObjectPatch()){
    /* counts-only: do not clone — MemberCountStore handles numbers; avoids isHub crash */
    return guild;
  }
  var id=String(guild.id),h=cfgHash(),m=_fakeMemo[id];
  if(m&&m.h===h&&m.out)return m.out;
  var c=cfg(),g=cloneGuild(guild);
  try{
    if(c.members!=null&&c.members>=0){g.memberCount=c.members;g.approximate_member_count=c.members;g.member_count=c.members;}
    if(c.online!=null&&c.online>=0){g.presenceCount=c.online;g.approximate_presence_count=c.online;g.presence_count=c.online;}
    if(c.boosts!=null&&c.boosts>=0){g.premiumSubscriberCount=c.boosts;g.premium_subscription_count=c.boosts;}
    if(c.boostLevel!=null){g.premiumTier=c.boostLevel;g.premium_tier=c.boostLevel;}
    if(c.vanity!=null){g.vanityURLCode=c.vanity;g.vanity_url_code=c.vanity;}
    if(c.name!=null)g.name=c.name;
    if(c.description!=null)g.description=c.description;
    if(c.guildIcon!=null)g.icon=c.guildIcon;
    if(c.guildBanner!=null)g.banner=c.guildBanner;
    if(c.guildSplash!=null)g.splash=c.guildSplash;
    if(featuresNeedPatch(c)){
      var feats=featureList(guild);
      setFeat(feats,"VERIFIED",!!c.featureVerified);
      setFeat(feats,"PARTNERED",!!c.featurePartnered);
      setFeat(feats,"COMMUNITY",!!c.featureCommunity);
      setFeat(feats,"DISCOVERABLE",!!c.featureDiscoverable);
      setFeat(feats,"VANITY_URL",!!(c.featureVanity||c.vanity));
      setFeat(feats,"BANNER",!!c.featureBanner||(c.boostLevel!=null&&c.boostLevel>=2));
      setFeat(feats,"ANIMATED_ICON",!!c.featureAnimatedIcon);
      setFeat(feats,"ANIMATED_BANNER",!!c.featureAnimatedBanner||(c.boostLevel!=null&&c.boostLevel>=3));
      if(c.boostLevel!=null&&c.boostLevel>=3){setFeat(feats,"VANITY_URL",true);setFeat(feats,"ANIMATED_BANNER",true);setFeat(feats,"BANNER",true);}
      var origF=guild.features;
      if(origF&&typeof origF.has==="function"&&typeof Set!=="undefined"){
        try{g.features=new Set(feats);}catch(_e){g.features=feats;}
      }else{
        g.features=feats;
      }
    }
  }catch(_e){return guild;}
  _fakeMemo[id]={h:h,src:guild,out:g};
  return g;
}

function getGuildStore(){return fbs("GuildStore")||fbp("getGuild","getGuilds")||fbp("getGuild");}
function getRawGuild(id){var s=getGuildStore();if(!s||!s.getGuild)return null;try{return s.getGuild(id);}catch(_e){return null;}}
function extractInviteCode(input){
  if(!input)return "";
  var s=String(input).trim();
  var m=s.match(/(?:discord(?:app)?\.com\/invite\/|discord\.gg\/)([a-zA-Z0-9-]+)/i);
  if(m)return m[1];
  if(/^[a-zA-Z0-9-]+$/.test(s))return s;
  return s.split("/").pop()||s;
}
function vanityMatches(code){
  if(!enabled()||!vanityResolve())return false;
  var v=str("vanity");return !!v&&String(code).toLowerCase()===String(v).toLowerCase();
}
function resolveTargetGuildId(){return targetId()||null;}
function buildFakeInvite(code){
  var gid=resolveTargetGuildId();if(!gid)return null;
  var raw=getRawGuild(gid)||{id:gid,name:str("name")||"Server",icon:null,features:[]};
  var g=applyFake(raw),c=cfg();
  return {
    code:String(code),type:0,
    approximate_member_count:c.members!=null?c.members:(g.memberCount||0),
    approximate_presence_count:c.online!=null?c.online:(g.presenceCount||0),
    guild:{id:String(g.id),name:g.name||"Server",icon:g.icon||null,banner:g.banner||null,splash:g.splash||null,
      features:Array.isArray(g.features)?g.features:[],vanity_url_code:c.vanity||code,
      premium_subscription_count:c.boosts!=null?c.boosts:0,premium_tier:c.boostLevel||0},
    channel:{id:String(gid),name:"general",type:0},inviter:null,expires_at:null,_fakeserver:true
  };
}

function softInjectLimit(){var n=num("injectMax");var v=(n!=null&&n>0&&isFinite(n))?Math.floor(n):50;if(v>150)v=150;return v;}
function fakeId(i){try{return String(1100000000000000000+i*17+7);}catch(_e){return "11"+(10000000000000+i);}}
function flagsFromNames(arr){
  var f=0;if(!arr)return f;
  (Array.isArray(arr)?arr:String(arr).split(/[,\s]+/)).forEach(function(name){
    name=String(name).toLowerCase().trim();
    for(var i=0;i<BADGES.length;i++)if(BADGES[i].k===name){f|=BADGES[i].flag;break;}
  });
  return f;
}

function parseProfiles(){
  var raw=str("vcProfiles")||"",count=num("vcCount");
  var key=raw+"|"+String(count)+"|"+String(softInjectLimit());
  if(_profileCache&&_profileCacheKey===key)return _profileCache;
  var list=[];
  if(raw){
    try{
      if(raw.trim().charAt(0)==="["){
        var j=JSON.parse(raw);
        if(Array.isArray(j))j.forEach(function(item,i){
          if(typeof item==="string")list.push({username:item,id:fakeId(i)});
          else if(item&&(item.username||item.name)){
            var flags=item.badgeFlags!=null?Number(item.badgeFlags):0;
            if(item.badges)flags|=flagsFromNames(item.badges);
            list.push({
              id:item.id?String(item.id):fakeId(i),
              username:String(item.username||item.name),
              globalName:item.globalName||item.displayName||item.username||item.name,
              avatar:item.avatar||null,banner:item.banner||null,
              bio:item.bio||item.about||null,pronouns:item.pronouns||null,
              accentColor:item.accentColor!=null?item.accentColor:item.accent,
              accentColor2:item.accentColor2!=null?item.accentColor2:null,
              badgeFlags:flags||0,nitro:item.nitro!=null?!!item.nitro:undefined,
              nitroLevel:item.nitroLevel!=null?item.nitroLevel:null,
              boostMonths:item.boostMonths!=null?item.boostMonths:null,
              customBadgeIds:item.customBadgeIds||item.specialBadges||null,
              badgeImage:item.badgeImage||null,badgeLabel:item.badgeLabel||null,
              oldName:item.oldName||null,appTag:!!item.appTag,bot:!!item.bot,
              tieredBadges:item.tieredBadges||null,nick:item.nick||null
            });
          }
        });
      }else{
        raw.split(/[\n,]+/).forEach(function(line,i){
          line=line.trim();if(!line)return;
          var parts=line.split("|");
          list.push({username:parts[0].trim(),avatar:(parts[1]&&parts[1].trim())||null,bio:(parts[2]&&parts[2].trim())||null,id:fakeId(i),badgeFlags:flagsFromNames(parts[3]||"")});
        });
      }
    }catch(e){log("profiles",String(e));}
  }
  if(!list.length&&count!=null&&count>0&&isFinite(count)){
    var limit=softInjectLimit(),n=Math.floor(count);
    if(n>limit){log("inject soft-limit",n,"→",limit);n=limit;}
    for(var i=0;i<n;i++)list.push({username:"Member"+(i+1),id:fakeId(i)});
  }
  if(list.length>softInjectLimit()){
    log("profiles clipped",list.length,"→",softInjectLimit());
    list=list.slice(0,softInjectLimit());
  }
  _profileCache=list;_profileCacheKey=key;return list;
}
function invalidateProfiles(){_profileCache=null;_profileCacheKey="";_fakeMemo={};_memberMapMemo={};_voiceMapMemo={};}
function findProfile(id){var p=parseProfiles();for(var i=0;i<p.length;i++)if(String(p[i].id)===String(id))return p[i];return null;}

function buildBadges(p){
  if(!p)return [];
  var out=[],f=p.badgeFlags||0;
  function pushFlag(flag){
    for(var i=0;i<BADGES.length;i++)if(BADGES[i].flag===flag&&(f&flag)){
      out.push({key:"flag_"+flag,id:"fs_flag_"+flag+"_"+p.id,label:BADGES[i].label,icon:BADGES[i].icon});return;
    }
  }
  pushFlag(FLAG.STAFF);
  if(p.nitroLevel!=null&&p.nitroLevel>=0&&NITRO_LEVELS[p.nitroLevel]){
    var nl=NITRO_LEVELS[p.nitroLevel];out.push({key:"nitro",id:"fs_nitro_"+p.id,label:nl.label,icon:nl.icon});
  }else if(p.nitro)out.push({key:"nitro",id:"fs_nitro_"+p.id,label:NITRO_LEVELS[0].label,icon:NITRO_LEVELS[0].icon});
  pushFlag(FLAG.PARTNER);pushFlag(FLAG.MOD_ALUMNI);pushFlag(FLAG.HYPESQUAD);
  pushFlag(FLAG.BRAVERY);pushFlag(FLAG.BRILLIANCE);pushFlag(FLAG.BALANCE);pushFlag(FLAG.EARLY_SUPPORTER);
  if(p.boostMonths!=null&&p.boostMonths>=0&&BOOST_ICONS[p.boostMonths])
    out.push({key:"boost",id:"fs_boost_"+p.id,label:"Server Boost - "+BOOST_LABELS[p.boostMonths],icon:BOOST_ICONS[p.boostMonths]});
  pushFlag(FLAG.BUG_HUNTER_2);pushFlag(FLAG.BUG_HUNTER_1);pushFlag(FLAG.DEV_VERIFIED);pushFlag(FLAG.ACTIVE_DEVELOPER);
  var ids=p.customBadgeIds||[],giftShown=false;
  if(Array.isArray(ids))ids.forEach(function(cid){
    if(GIFT_IDS.indexOf(cid)!==-1){if(giftShown)return;giftShown=true;}
    var sb=SPECIAL[cid];if(!sb)return;
    var label=(cid==="oldname"&&p.oldName)?("Originally known as "+p.oldName):sb.label;
    out.push({key:cid,id:"fs_"+cid+"_"+p.id,label:label,icon:sb.icon});
  });
  if(p.badgeImage)out.push({key:"custom_img",id:"fs_img_"+p.id,label:p.badgeLabel||"Custom",icon:p.badgeImage});
  if(p.tieredBadges&&typeof p.tieredBadges==="object"){
    Object.keys(p.tieredBadges).forEach(function(tk){
      var icons=TIER_ICONS[tk];if(!icons)return;
      var tier=Number(p.tieredBadges[tk])||0;
      var icon=icons[tier>=icons.length-1?icons.length-1:0];
      out.push({key:"tier_"+tk,id:"fs_tier_"+tk+"_"+p.id,label:tk.replace(/_/g," ")+" · tier "+tier,icon:icon});
    });
  }
  return out;
}

function makeUser(p){
  var flags=p.badgeFlags||0,premium=(p.nitro||(p.nitroLevel!=null&&p.nitroLevel>=0))?2:0;
  return {id:String(p.id),username:p.username||"User",globalName:p.globalName||p.username||"User",global_name:p.globalName||p.username||"User",
    discriminator:"0",avatar:p.avatar||null,banner:p.banner||null,bio:p.bio||null,pronouns:p.pronouns||null,
    accentColor:p.accentColor!=null?p.accentColor:null,accent_color:p.accentColor!=null?p.accentColor:null,
    bot:!!p.bot||!!p.appTag,system:false,publicFlags:flags,public_flags:flags,flags:flags,
    premiumType:premium,premium_type:premium,_fakeserver:true,_fs:p};
}
function makeMember(p,guildId){
  var u=makeUser(p);
  return {userId:String(p.id),user_id:String(p.id),guildId:String(guildId),guild_id:String(guildId),
    nick:p.nick||null,roles:[],joinedAt:new Date().toISOString(),joined_at:new Date().toISOString(),user:u,_fakeserver:true};
}
function makeProfile(p){
  var u=makeUser(p),theme=null;
  if(p.accentColor!=null){
    var ac=typeof p.accentColor==="string"?parseInt(String(p.accentColor).replace("#",""),16):Number(p.accentColor);
    var ac2=p.accentColor2!=null?(typeof p.accentColor2==="string"?parseInt(String(p.accentColor2).replace("#",""),16):Number(p.accentColor2)):ac;
    if(isFinite(ac))theme=[ac,isFinite(ac2)?ac2:ac];
  }
  return {userId:String(p.id),user_id:String(p.id),bio:p.bio||null,pronouns:p.pronouns||null,banner:p.banner||null,
    accentColor:p.accentColor!=null?p.accentColor:null,accent_color:p.accentColor!=null?p.accentColor:null,
    themeColors:theme,theme_colors:theme,premiumType:u.premiumType,premium_type:u.premiumType,
    badges:buildBadges(p).map(function(b){return {id:b.id,description:b.label,icon:"dummy",iconSrc:b.icon};}),
    user:u,_fakeserver:true,_fs:p};
}
function makeVoiceState(userId,channelId,guildId,s){
  return {userId:String(userId),user_id:String(userId),channelId:String(channelId),channel_id:String(channelId),
    guildId:String(guildId),guild_id:String(guildId),sessionId:"fs_"+userId+"_"+s,session_id:"fs_"+userId+"_"+s,
    deaf:false,mute:false,selfDeaf:false,selfMute:false,self_deaf:false,self_mute:false,selfVideo:false,self_video:false,suppress:false,_fakeserver:true};
}

function vcChannelAllowed(channelId,guildId){
  if(!enabled()||!vcEnabled())return false;
  var only=str("vcChannelId");if(only)return String(channelId)===String(only);
  if(targetId()&&String(guildId)!==targetId()&&!applyAllGuilds())return false;
  if(!targetId()&&!applyAllGuilds())return false;
  return true;
}
function injectVoiceMap(map,channelId,guildId){
  if(!map||typeof map!=="object")map={};
  if(!vcChannelAllowed(channelId,guildId))return map;
  var profiles=parseProfiles();if(!profiles.length)return map;
  var out={};try{for(var k in map)if(Object.prototype.hasOwnProperty.call(map,k))out[k]=map[k];}catch(_e){out=map;}
  profiles.forEach(function(p,i){var uid=String(p.id);if(out[uid]&&!out[uid]._fakeserver)return;out[uid]=makeVoiceState(uid,channelId,guildId,i);});
  return out;
}
var _memberMapMemo={},_voiceMapMemo={};
function injectMemberMap(map,guildId){
  if(!enabled()||!membersEnabled())return map;
  if(!shouldPatch(guildId)&&!(applyAllGuilds()&&guildId))return map;
  var profiles=parseProfiles();if(!profiles.length)return map||{};
  var h=cfgHash()+"|"+String(guildId)+"|"+profiles.length;
  var prev=_memberMapMemo[h];
  if(prev&&prev.base===map)return prev.out;
  var out={};if(map&&typeof map==="object"){try{for(var k in map)if(Object.prototype.hasOwnProperty.call(map,k))out[k]=map[k];}catch(_e){out=map||{};}}
  profiles.forEach(function(p){var uid=String(p.id);if(out[uid]&&!out[uid]._fakeserver)return;out[uid]=makeMember(p,guildId);});
  _memberMapMemo={};_memberMapMemo[h]={base:map,out:out};
  return out;
}

function patchUserStore(){
  var store=fbs("UserStore")||fbp("getUser","getUsers")||fbp("getUser");
  if(!store||typeof store.getUser!=="function")return;
  try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getUser",store,function(args,orig){
    var real=(typeof orig==="function"?orig.apply(this,args):null);if(real&&!real._fakeserver)return real;
    if(!enabled()||(!vcEnabled()&&!membersEnabled()))return real;
    var p=findProfile(args&&args[0]);return p?makeUser(p):real;
  }));}catch(_e){}
}
function patchUserProfileStore(){
  if(!profilesEnabled())return;
  var store=fbs("UserProfileStore")||fbp("getUserProfile","getGuildMemberProfile")||fbp("getUserProfile");
  if(!store)return;
  ["getUserProfile","getGuildMemberProfile"].forEach(function(fn){
    if(typeof store[fn]!=="function")return;
    try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead(fn,store,function(args,orig){
      var real=(typeof orig==="function"?orig.apply(this,args):null),p=findProfile(args&&args[0]);
      if(!p||!enabled())return real;
      var fake=makeProfile(p);
      if(real&&typeof real==="object"){var m=shallow(real);Object.keys(fake).forEach(function(k){if(fake[k]!=null)m[k]=fake[k];});return m;}
      return fake;
    }));}catch(_e){}
  });
}
function patchUseBadges(){
  if(!profilesEnabled())return;
  var mod=fbn("useBadges")||fbp("useBadges");
  if(!mod){log("useBadges missing");return;}
  var target=mod,fn="default";
  if(typeof mod.default!=="function"){if(typeof mod==="function"){/* can't instead on function alone easily */return;}log("useBadges shape");return;}
  try{
    if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead(fn,target,function(args,orig){
      var result=orig.apply(this,args);
      try{
        var userId=args&&args[0];
        if(userId&&typeof userId==="object")userId=userId.userId||userId.user_id||userId.id;
        if(!userId||!Array.isArray(result))return result;
        var p=findProfile(userId);if(!p||!enabled())return result;
        buildBadges(p).forEach(function(b){
          _badgeSources[b.id]=b.icon;
          result=result.concat([{id:b.id,description:b.label,icon:"dummy",iconSrc:b.icon}]);
        });
      }catch(_e){}
      return result;
    }));
    log("useBadges");
  }catch(e){log("useBadges",String(e));}
  try{
    var badge=fbn("ProfileBadge");
    if(badge&&typeof badge.default==="function"){
      if(patcher&&typeof patcher.before==="function")pushPatch(patcher.before("default",badge,function(args){
        try{var props=args&&args[0];if(props&&props.id&&_badgeSources[props.id])args[0]=Object.assign({},props,{source:{uri:_badgeSources[props.id]}});}catch(_e){}
      }));
    }
  }catch(_e){}
}
function patchMemberStore(){
  var store=fbs("GuildMemberStore")||fbp("getMember","getMembers")||fbp("getMembers");if(!store)return;
  if(typeof store.getMember==="function")try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getMember",store,function(args,orig){
    var real=(typeof orig==="function"?orig.apply(this,args):null);if(real)return real;
    if(!enabled()||!membersEnabled())return real;
    var guildId=args&&args[0],userId=args&&args[1];
    if(!shouldPatch(guildId)&&!applyAllGuilds())return real;
    var p=findProfile(userId);return p?makeMember(p,guildId):real;
  }));}catch(_e){}
  if(typeof store.getMembers==="function")try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getMembers",store,function(args,orig){
    return injectMemberMap(orig.apply(this,args),args&&args[0]);
  }));}catch(_e){}
}
function patchPresence(){
  var store=fbs("PresenceStore")||fbp("getStatus","getActivities")||fbp("getStatus");
  if(!store||typeof store.getStatus!=="function")return;
  try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getStatus",store,function(args,orig){
    var real=(typeof orig==="function"?orig.apply(this,args):null);if(real&&real!=="offline")return real;
    if(!enabled()||!membersEnabled())return real;
    return findProfile(args&&args[0])?"online":real;
  }));}catch(_e){}
}
function patchVoiceStateStore(){
  var store=fbs("VoiceStateStore")||fbp("getVoiceStates","getVoiceStatesForChannel")||fbp("getVoiceStatesForChannel");if(!store)return;
  if(typeof store.getVoiceStatesForChannel==="function")try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getVoiceStatesForChannel",store,function(args,orig){
    var channelId=args&&args[0],res=orig.apply(this,args),guildId=null;
    try{var CS=fbs("ChannelStore")||fbp("getChannel");if(CS&&CS.getChannel){var ch=CS.getChannel(channelId);if(ch)guildId=ch.guild_id||ch.guildId;}}catch(_e){}
    if(!guildId)guildId=resolveTargetGuildId();
    return injectVoiceMap(res||{},channelId,guildId);
  }));}catch(_e){}
  if(typeof store.getVoiceStates==="function")try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getVoiceStates",store,function(args,orig){
    var guildId=args&&args[0],res=orig.apply(this,args);
    if(!res||typeof res!=="object"||!enabled()||!vcEnabled())return res;
    if(targetId()&&String(guildId)!==targetId()&&!applyAllGuilds())return res;
    var only=str("vcChannelId"),out={};
    try{for(var cid in res)if(Object.prototype.hasOwnProperty.call(res,cid))out[cid]=res[cid];}catch(_e){return res;}
    if(only)out[only]=injectVoiceMap(out[only]||{},only,guildId);
    else Object.keys(out).forEach(function(cid){if(out[cid]&&typeof out[cid]==="object")out[cid]=injectVoiceMap(out[cid],cid,guildId);});
    return out;
  }));}catch(_e){}
}
function patchGuildStore(){
  var store=getGuildStore();if(!store)return;
  if(typeof store.getGuild==="function")try{if(patcher&&typeof patcher.after==="function")pushPatch(patcher.after("getGuild",store,function(a,g){try{return applyFake(g);}catch(_e){return g;}}));}catch(_e){}
  /* getGuilds not patched — only getGuild(target) to avoid full-list ref churn */
}
function patchMemberCountStore(){
  var store=fbs("GuildMemberCountStore")||fbp("getMemberCount","getOnlineCount");if(!store)return;
  function wrap(fn,kind){if(typeof store[fn]!=="function")return;
    try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead(fn,store,function(args,orig){
      try{
        var id=args&&args[0];
        if(shouldPatch(id)){
          var c=cfg();
          if(kind==="online"&&c.online!=null&&isFinite(c.online))return c.online;
          if(kind==="members"&&c.members!=null&&isFinite(c.members))return c.members;
        }
      }catch(_e){}
      try{return typeof orig==="function"?orig.apply(this,args):0;}catch(_e){return 0;}
    }));}catch(_e){}}
  wrap("getMemberCount","members");wrap("getOnlineCount","online");wrap("getPresenceCount","online");
}
function patchInviteResolve(){
  if(!vanityResolve())return;
  var invStore=fbs("InviteStore")||fbp("getInvite","getInvites");
  if(invStore&&typeof invStore.getInvite==="function")try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead("getInvite",invStore,function(args,orig){
    var code=extractInviteCode(args&&args[0]);if(vanityMatches(code)){var fake=buildFakeInvite(code);if(fake)return fake;}
    return orig.apply(this,args);
  }));}catch(_e){}
  [fbp("resolveInvite","getInviteContext"),fbp("resolveInvite")].forEach(function(mod){
    if(!mod)return;
    ["resolveInvite","fetchInvite"].forEach(function(fn){
      if(typeof mod[fn]!=="function")return;
      try{if(patcher&&typeof patcher.instead==="function")pushPatch(patcher.instead(fn,mod,function(args,orig){
        var code=extractInviteCode(args&&args[0]);
        if(vanityMatches(code)){var fake=buildFakeInvite(code);if(fake){
          try{var Flux=fbp("dispatch","subscribe")||fbs("Dispatcher");if(Flux&&Flux.dispatch)Flux.dispatch({type:"INVITE_RESOLVE_SUCCESS",invite:fake,code:code});}catch(_e){}
          return Promise.resolve({invite:fake,code:code});
        }}
        return orig.apply(this,args);
      }));}catch(_e){}
    });
  });
  /* HTTP.get invite intercept removed — was breaking connection */

  try{
    var Flux=fbp("dispatch","subscribe")||fbs("Dispatcher");
    if(Flux&&typeof Flux.dispatch==="function"){
      // after only — never replace the dispatcher; connection-critical
      if(patcher&&typeof patcher.after==="function")pushPatch(patcher.after("dispatch",Flux,function(args){
        try{
          var a=args&&args[0];
          if(a&&a.type==="INVITE_RESOLVE_FAILURE"&&vanityMatches(a.code)){
            var fake=buildFakeInvite(a.code);
            if(fake){
              try{Flux.dispatch({type:"INVITE_RESOLVE_SUCCESS",invite:fake,code:a.code});}catch(_e){}
            }
          }
        }catch(_e){}
      }));
    }
  }catch(_e){}
}

var _applyTimer=null,_applyGen=0;
function scheduleApply(){
  if(_applyTimer)clearTimeout(_applyTimer);
  _applyTimer=setTimeout(function(){_applyTimer=null;applyAll();},400);
}
function applyAll(){
  try{unpatchAll();}catch(_e){}
  try{invalidateProfiles();}catch(_e){}
  _badgeSources={};_fakeMemo={};_memberMapMemo={};_voiceMapMemo={};
  if(!enabled())return;
  if(!patcher){log("no vendetta.patcher");return;}
  function run(name,fn){try{fn();}catch(e){log(name,String(e));}}
  /* always: count chrome only — cheap, no object graphs */
  run("memberCount",patchMemberCountStore);
  /* guild chrome (boosts/vanity/icon) only with a target or apply-all */
  if((targetId()||applyAllGuilds())&&needsGuildObjectPatch())run("guild",patchGuildStore);
  if(vanityResolve()&&(targetId()||applyAllGuilds()))run("invite",patchInviteResolve);
  /* heavy inject paths — off by default */
  if(membersEnabled()){
    run("member",patchMemberStore);
    run("user",patchUserStore);
    run("presence",patchPresence);
  }
  if(vcEnabled()){
    run("voice",patchVoiceStateStore);
    if(!membersEnabled())run("user",patchUserStore);
  }
  if(profilesEnabled()){
    run("userProfile",patchUserProfileStore);
    run("badges",patchUseBadges);
    if(!membersEnabled()&&!vcEnabled())run("user",patchUserStore);
  }
  try{log("2.6 · counts ok · inject members="+membersEnabled()+" vc="+vcEnabled()+" profiles="+profilesEnabled());}catch(_e){}
}
function onLoad(){
  try{
    if(typeof storage.enabled!=="boolean")storage.enabled=true;
    if(typeof storage.applyAll!=="boolean")storage.applyAll=false;
    if(typeof storage.vanityResolve!=="boolean")storage.vanityResolve=true;
    if(typeof storage.vcEnabled!=="boolean")storage.vcEnabled=false;
    if(typeof storage.membersEnabled!=="boolean")storage.membersEnabled=false;
    if(typeof storage.profilesEnabled!=="boolean")storage.profilesEnabled=false;
    ["guildId","members","online","boosts","boostLevel","vanity","name","description","vcChannelId","vcCount","vcProfiles","injectMax","guildIcon","guildBanner","guildSplash"].forEach(function(k){if(storage[k]==null)storage[k]="";});
    ["featureVerified","featurePartnered","featureCommunity","featureDiscoverable","featureVanity","featureBanner","featureAnimatedBanner","featureAnimatedIcon"].forEach(function(k){if(typeof storage[k]!=="boolean")storage[k]=false;});
  }catch(_e){}
  try{if(!patcher)toast("Fakeserver: no patcher");else setTimeout(function(){try{applyAll();}catch(e){log("applyAll",String(e));}},0);}catch(_e){}toast("Fakeserver 2.6");
}
function onUnload(){try{unpatchAll();}catch(_e){}try{invalidateProfiles();}catch(_e){}_badgeSources={};_fakeMemo={};_memberMapMemo={};_voiceMapMemo={};}

function Settings(){
  try{
    try{if(vendetta.storage&&vendetta.storage.useProxy)vendetta.storage.useProxy(storage);}catch(_e){}
    var React=(metro.common&&metro.common.React)||fbp("useState","createElement");
    if(React&&!React.createElement&&React.default)React=React.default;
    var RN=(ui.components&&ui.components.General)||(metro.common&&metro.common.ReactNative)||fbp("View","Text","ScrollView","TextInput");
    var Forms=(ui.components&&ui.components.Forms)||fbp("FormSection","FormRow","FormSwitch","FormInput")||{};
    if(!React||typeof React.createElement!=="function")return null;
    var useState=React.useState;
    if(typeof useState!=="function")return null;

    var FormSection=Forms.FormSection,FormRow=Forms.FormRow,FormSwitch=Forms.FormSwitch,FormInput=Forms.FormInput;
    var View=(RN&&RN.View)||"View",Text=(RN&&RN.Text)||"Text",TextInput=(RN&&RN.TextInput)||"TextInput";
    var ScrollView=RN&&RN.ScrollView,SwitchComp=RN&&RN.Switch;
    var Touch=(RN&&(RN.TouchableOpacity||RN.Pressable))||View;

    function Line(t,c){
      return React.createElement(Text,{style:{color:c||"#888",paddingHorizontal:12,paddingVertical:3,fontSize:12}},String(t));
    }
    function Toggle(title,value,onChange){
      if(FormRow&&FormSwitch){
        return React.createElement(FormRow,{
          label:title,
          trailing:React.createElement(FormSwitch,{value:!!value,onValueChange:function(v){try{onChange(!!v);}catch(_e){}}})
        });
      }
      if(SwitchComp){
        return React.createElement(View,{style:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:12,paddingVertical:10}},
          React.createElement(Text,{style:{color:"#fff",fontSize:15,flex:1}},title),
          React.createElement(SwitchComp,{value:!!value,onValueChange:function(v){try{onChange(!!v);}catch(_e){}}})
        );
      }
      return React.createElement(Touch,{onPress:function(){try{onChange(!value);}catch(_e){}},style:{padding:12}},
        React.createElement(Text,{style:{color:"#fff"}},title+" · "+(value?"ON":"OFF")));
    }
    function Field(label,key,ph){
      var st=useState(String(storage[key]==null?"":storage[key]));
      var val=st[0],setVal=st[1];
      function commit(t){setVal(t);storage[key]=t;try{invalidateProfiles();_fakeMemo={};}catch(_e){}}
      if(FormInput)return React.createElement(FormInput,{title:label,value:val,placeholder:ph||"",onChange:commit});
      return React.createElement(View,{style:{paddingHorizontal:12,paddingVertical:8}},
        React.createElement(Text,{style:{color:"#ccc",fontSize:13,marginBottom:4}},label),
        React.createElement(TextInput,{
          value:val,placeholder:ph||"",placeholderTextColor:"#666",onChangeText:commit,
          multiline:key==="vcProfiles",
          style:{backgroundColor:"#1a1a1a",color:"#fff",padding:10,borderRadius:8,minHeight:key==="vcProfiles"?120:40}
        })
      );
    }

    var kids=[
      Toggle("Enable",enabled(),function(v){storage.enabled=!!v;try{applyAll();}catch(_e){}}),
      Toggle("Member list",membersEnabled(),function(v){storage.membersEnabled=!!v;try{applyAll();}catch(_e){}}),
      Toggle("VC members",vcEnabled(),function(v){storage.vcEnabled=!!v;try{applyAll();}catch(_e){}}),
      Toggle("Rich profiles + badges",profilesEnabled(),function(v){storage.profilesEnabled=!!v;try{applyAll();}catch(_e){}}),
      Toggle("Vanity resolve",vanityResolve(),function(v){storage.vanityResolve=!!v;try{applyAll();}catch(_e){}}),
      Field("Target guild ID","guildId",""),
      Field("Members unlimited","members",""),
      Field("Online unlimited","online",""),
      Field("Boosts unlimited","boosts",""),
      Field("Boost level 0-3","boostLevel","3"),
      Field("Vanity","vanity",""),
      Field("Guild icon hash","guildIcon",""),
      Field("Guild banner hash","guildBanner",""),
      Field("Guild splash hash","guildSplash",""),
      Field("VC channel ID","vcChannelId","empty=all"),
      Field("People count","vcCount",""),
      Field("Profiles JSON","vcProfiles","CustomProfile schema"),
      Field("Inject soft-max (objects, max 150)","injectMax","50"),
      Line("Amounts (members/online/boosts) = counts only. Turn on Member list / VC / Profiles to inject people.","#9cf"),
      Line("Fakeserver 2.6 · vendetta.patcher "+(patcher?"ok":"missing"),"#666")
    ];

    var body=FormSection?React.createElement(FormSection,{title:"Fakeserver 2.6.0"},kids):React.createElement(View,null,kids);
    if(ScrollView){
      return React.createElement(ScrollView,{
        style:{flex:1},
        contentContainerStyle:{paddingBottom:160,paddingTop:8},
        keyboardShouldPersistTaps:"handled",
        nestedScrollEnabled:true,
        showsVerticalScrollIndicator:true
      },body);
    }
    return body;
  }catch(e){log("Settings",String(e));return null;}
}
return{onLoad:onLoad,onUnload:onUnload,settings:Settings};
})()
