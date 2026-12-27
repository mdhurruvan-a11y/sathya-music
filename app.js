// Supabase project URL மற்றும் anon/public key இங்கே அமைக்க வேண்டும்.
const SUPABASE_URL = "https://yzxphrzhhslujeyugev.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_YUeZW7AODdoiXcf-yQ53pA_Xza4oTU_";
const ready = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("PASTE_");
const db = ready ? window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
const $=id=>document.getElementById(id), audio=$("audio");let tracks=[];
$("year").textContent=new Date().getFullYear();
$("adminOpen").onclick=()=>$("adminModal").classList.add("show");
$("closeModal").onclick=()=>$("adminModal").classList.remove("show");
$("adminModal").onclick=e=>{if(e.target===$("adminModal"))$("adminModal").classList.remove("show")};
function status(t){$("status").textContent=t}
function render(){let q=$("search").value.toLowerCase(),cat=$("category").value;let list=tracks.filter(t=>(!cat||t.category===cat)&&(`${t.title} ${t.artist}`.toLowerCase().includes(q)));$("empty").hidden=!!list.length;$("songList").innerHTML="";list.forEach(t=>{let d=document.createElement("div");d.className="song";let cover=document.createElement("div");cover.className="cover";cover.textContent="♫";let info=document.createElement("div");let b=document.createElement("b");b.textContent=t.title;let s=document.createElement("small");s.textContent=" · "+t.artist+(t.category?" · "+t.category:"");info.append(b,s);let btn=document.createElement("button");btn.textContent="▶";btn.onclick=()=>{audio.src=t.audio_url;audio.play();$("nowTitle").textContent=t.title;$("nowArtist").textContent=t.artist};d.append(cover,info,btn);$("songList").append(d)})}
async function load(){if(!db)return;let {data,error}=await db.from("tracks").select("*").order("created_at",{ascending:false});if(error){status(error.message);return}tracks=data||[];render()}
$("search").oninput=render;$("category").onchange=render;
$("playPause").onclick=()=>{if(!audio.src)return;if(audio.paused){audio.play();$("playPause").textContent="Ⅱ"}else{audio.pause();$("playPause").textContent="▶"}};
audio.ontimeupdate=()=>{if(audio.duration){$("progress").value=audio.currentTime/audio.duration*100;$("clock").textContent=Math.floor(audio.currentTime/60)+":"+String(Math.floor(audio.currentTime%60)).padStart(2,"0")}};
$("progress").oninput=()=>{if(audio.duration)audio.currentTime=audio.duration*Number($("progress").value)/100};
$("loginForm").onsubmit=async e=>{e.preventDefault();if(!db){status("முதலில் Supabase அமைப்பை முடிக்க வேண்டும். README-தமிழ்.txt பார்க்கவும்.");return}let {error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});if(error){status(error.message);return}$("loginForm").hidden=true;$("uploadArea").hidden=false;status("Admin Login வெற்றி")};
$("logout").onclick=async()=>{await db.auth.signOut();$("loginForm").hidden=false;$("uploadArea").hidden=true};
$("uploadForm").onsubmit=async e=>{e.preventDefault();let {data:{user}}=await db.auth.getUser();if(!user){status("முதலில் Login செய்யுங்கள்");return}let f=$("audioFile").files[0];if(!f)return;if(f.size>50*1024*1024){status("Audio கோப்பு 50 MB-க்கு குறைவாக இருக்க வேண்டும்");return}status("Upload ஆகிறது…");let name=Date.now()+"-"+f.name.replace(/[^a-zA-Z0-9._-]/g,"_");let up=await db.storage.from("songs").upload(name,f);if(up.error){status(up.error.message);return}let url=db.storage.from("songs").getPublicUrl(name).data.publicUrl;let {error}=await db.from("tracks").insert({title:$("trackTitle").value,artist:$("artist").value,category:$("trackCategory").value,audio_url:url,uploaded_by:user.id});if(error){status(error.message);return}status("பாடல் Upload செய்யப்பட்டது");$("uploadForm").reset();load()};
if(!ready)status("Admin Upload இயக்க Supabase அமைப்பு தேவை. README-தமிழ்.txt வழிகாட்டியைப் பார்க்கவும்.");load();
