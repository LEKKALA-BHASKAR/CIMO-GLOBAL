// Content modules reference icons by name (e.g. icon: 'ShieldCheck'). Only the icons listed here
// are bundled; add an import + map entry to make a new name available.
import {
  Brain, Cloud, ShieldCheck, Shield, Server, Factory, AppWindow, Network, Cpu, Wifi, Microscope, FlaskConical,
  Pill, Stethoscope, HeartPulse, ClipboardCheck, FileCheck, Scale, Gauge, Wrench, Truck, Users, UserCheck,
  Handshake, Target, Rocket, Lightbulb, ChartLine, ChartBar, ChartPie, Database, Lock, KeyRound, Eye, Radar, Bug,
  CodeXml, TestTubeDiagonal, Layers, Workflow, Settings2, Zap, Sun, Wind, Fuel, Atom, Building2, Landmark,
  GraduationCap, Briefcase, Globe, MapPin, Clock, CalendarCheck, MessageSquare, Award, Sparkles, Leaf, Recycle,
  HardHat, Boxes, ShoppingCart, Smartphone, Monitor, Headphones, BookOpen, Compass, RefreshCw, ArrowLeftRight,
  Hospital, Dna, Activity, Puzzle, Route, Battery, Antenna, CircuitBoard, BadgeCheck, Search, FileText, Megaphone,
  Container, GitBranch, Bot, Cog, Hammer, Plug, Siren, Plane, Package, Store, Warehouse, ScanLine, Fingerprint,
  ServerCog, CloudCog,
} from 'lucide-react'

export const icons = {
  Brain, Cloud, ShieldCheck, Shield, Server, Factory, AppWindow, Network, Cpu, Wifi, Microscope, FlaskConical,
  Pill, Stethoscope, HeartPulse, ClipboardCheck, FileCheck, Scale, Gauge, Wrench, Truck, Users, UserCheck,
  Handshake, Target, Rocket, Lightbulb, ChartLine, ChartBar, ChartPie, Database, Lock, KeyRound, Eye, Radar, Bug,
  CodeXml, TestTubeDiagonal, Layers, Workflow, Settings2, Zap, Sun, Wind, Fuel, Atom, Building2, Landmark,
  GraduationCap, Briefcase, Globe, MapPin, Clock, CalendarCheck, MessageSquare, Award, Sparkles, Leaf, Recycle,
  HardHat, Boxes, ShoppingCart, Smartphone, Monitor, Headphones, BookOpen, Compass, RefreshCw, ArrowLeftRight,
  Hospital, Dna, Activity, Puzzle, Route, Battery, Antenna, CircuitBoard, BadgeCheck, Search, FileText, Megaphone,
  Container, GitBranch, Bot, Cog, Hammer, Plug, Siren, Plane, Package, Store, Warehouse, ScanLine, Fingerprint,
  ServerCog, CloudCog,
}

export default function Icon({ name, className, size }) {
  const C = icons[name]
  if (!C) return null
  return <C aria-hidden="true" className={className} width={size} height={size} strokeWidth={1.6} />
}
