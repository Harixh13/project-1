import {useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Compass,LayoutDashboard,Sparkles,GraduationCap,BookOpen,CalendarDays,Wallet,Menu,X,Sun,Moon,LogOut,ArrowUpRight,Target} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
const navigation = [
 ['/dashboard','Overview',LayoutDashboard],['/mentor','AI Mentor',Sparkles],['/predictor','College finder',GraduationCap],['/quiz','Career discovery',Target],['/government-exams','Exam explorer',CalendarDays],['/scholarships','Scholarships',Wallet],['/resources','Study library',BookOpen]
];
export default function Workspace({children}){
 const {user,logout}=useAuth(); const {pathname}=useLocation();
 const [open,setOpen]=useState(false);
 const [dark,setDark]=useState(()=>localStorage.getItem('theme')==='dark');
 function theme(){const next=!dark;setDark(next);document.documentElement.classList.toggle('dark',next);localStorage.setItem('theme',next?'dark':'light');}
 const landing=pathname==='/'||pathname==='/signin';
 const brand=<Link to="/" className="en-brand"><span className="en-logo"><Compass size={24}/></span><span>edu<span className="en-accent">nav.</span><small>YOUR NEXT CHAPTER</small></span></Link>;
 return <div className={'en-shell '+(landing?'en-public':'')}>
 {!landing&&<><button className={'en-overlay '+(open?'visible':'')} aria-label="Close navigation" onClick={()=>setOpen(false)}/><aside className={'en-sidebar '+(open?'visible':'')}>{brand}<div className="en-nav-label">WORKSPACE</div><nav>{navigation.map(([to,label,Icon])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>'en-nav '+(isActive?'active':'')}><Icon size={19}/>{label}</NavLink>)}</nav><div className="en-side-note"><Sparkles size={20}/><strong>Find your direction.</strong><p>Explore possibilities, one decision at a time.</p><Link to="/mentor" onClick={()=>setOpen(false)}>Ask EduNav <ArrowUpRight size={14}/></Link></div></aside></>}
 <div className="en-main"><header className="en-top">{landing?brand:<><button className="en-icon en-menu" aria-label="Open navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><span className="en-crumb">Workspace / <strong>{navigation.find(x=>x[0]===pathname)?.[1]||'Explore'}</strong></span></>}<div className="en-top-actions"><button className="en-icon" aria-label="Toggle theme" onClick={theme}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button>{user?<button className="en-icon" aria-label="Sign out" onClick={logout}><LogOut size={19}/></button>:<Link className="en-button en-small" to="/signin">Sign in <ArrowUpRight size={15}/></Link>}</div></header>{children}</div></div>
}
