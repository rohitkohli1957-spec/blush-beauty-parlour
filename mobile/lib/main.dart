import 'package:flutter/material.dart';
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart' as p;
void main() async {
 WidgetsFlutterBinding.ensureInitialized();
 final db=await openDatabase(p.join(await getDatabasesPath(),'blush.db'),version:1,onCreate:(d,v) async {
 await d.execute('CREATE TABLE bookings(id INTEGER PRIMARY KEY, customer TEXT NOT NULL, service TEXT NOT NULL, price INTEGER NOT NULL, slot TEXT NOT NULL, stylist TEXT NOT NULL, status TEXT NOT NULL)');
 });
 runApp(Blush(db));
}
const services=<String,int>{'Haircut':499,'Facial':999,'Manicure':599,'Hair Spa':1299,'Bridal Makeup':4999,'Pedicure':699};
class Blush extends StatelessWidget {
 final Database db; const Blush(this.db,{super.key});
 @override Widget build(BuildContext context)=>MaterialApp(debugShowCheckedModeBanner:false,title:'Blush',theme:ThemeData(useMaterial3:true,colorScheme:ColorScheme.fromSeed(seedColor:const Color(0xff925d73)),scaffoldBackgroundColor:const Color(0xfffff8f5)),home:Home(db));
}
class Home extends StatefulWidget {
 final Database db; const Home(this.db,{super.key});
 @override State<Home> createState()=>_HomeState();
}
class _HomeState extends State<Home>{
 int tab=0; bool owner=false; List<Map<String,Object?>> bookings=[];
 @override void initState(){super.initState(); refresh();}
 Future<void> refresh() async {final rows=await widget.db.query('bookings',orderBy:'id DESC');if(mounted)setState(()=>bookings=rows);}
 Future<void> book(String service,int price) async {
 final name=TextEditingController(); String stylist='Priya'; DateTime day=DateTime.now().add(const Duration(days:1)); TimeOfDay time=const TimeOfDay(hour:11,minute:0);
 final ok=await showDialog<bool>(context:context,builder:(ctx)=>StatefulBuilder(builder:(ctx,update)=>AlertDialog(title:Text('Book $service'),content:SingleChildScrollView(child:Column(mainAxisSize:MainAxisSize.min,children:[
 Text('₹$price • Blush Beauty Studio'),TextField(controller:name,decoration:const InputDecoration(labelText:'Customer name')),
 DropdownButton<String>(value:stylist,items:['Priya','Neha','Any available'].map((s)=>DropdownMenuItem(value:s,child:Text(s))).toList(),onChanged:(s)=>update(()=>stylist=s!)),
 ListTile(title:Text(day.toString().substring(0,10)),leading:const Icon(Icons.calendar_month),onTap:() async {final d=await showDatePicker(context:ctx,initialDate:day,firstDate:DateTime.now(),lastDate:DateTime.now().add(const Duration(days:90)));if(d!=null)update(()=>day=d);}),
 ListTile(title:Text(time.format(ctx)),leading:const Icon(Icons.schedule),onTap:() async {final t=await showTimePicker(context:ctx,initialTime:time);if(t!=null)update(()=>time=t);}),
 const Text('Pay at parlour')
 ])),actions:[TextButton(onPressed:()=>Navigator.pop(ctx,false),child:const Text('Cancel')),FilledButton(onPressed:(){if(name.text.trim().isNotEmpty)Navigator.pop(ctx,true);},child:const Text('Confirm booking'))])));
 if(ok==true){await widget.db.insert('bookings',{'customer':name.text.trim(),'service':service,'price':price,'slot':DateTime(day.year,day.month,day.day,time.hour,time.minute).toIso8601String(),'stylist':stylist,'status':'Confirmed'});await refresh();if(mounted){setState(()=>tab=1);ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content:Text('Appointment confirmed')));}}name.dispose();
 }
 Future<void> status(int id,String value) async {await widget.db.update('bookings',{'status':value},where:'id = ?',whereArgs:[id]);await refresh();}
 @override Widget build(BuildContext context){
 final revenue=bookings.where((b)=>b['status']=='Paid').fold<int>(0,(a,b)=>a+(b['price'] as int));
 return Scaffold(appBar:AppBar(title:const Text('Blush • Beauty Studio'),actions:[TextButton(onPressed:()=>setState((){owner=!owner;tab=0;}),child:Text(owner?'Customer mode':'Owner mode'))]),body:ListView(padding:const EdgeInsets.all(16),children:[
 if(tab==0)...[
 Text(owner?'Business overview':'Hello, beautiful!',style:Theme.of(context).textTheme.headlineMedium),
 const SizedBox(height:8),
 Card(child:Padding(padding:const EdgeInsets.all(24),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Icon(owner?Icons.analytics:Icons.spa,size:44),Text(owner?'Revenue ₹$revenue':'Your moment of self-care',style:Theme.of(context).textTheme.titleLarge),Text(owner?'Total appointments: ${bookings.length}':'Explore our signature beauty treatments')]))),
 if(!owner)...services.entries.map((s)=>Card(child:ListTile(leading:const CircleAvatar(child:Icon(Icons.spa)),title:Text(s.key),subtitle:Text('₹${s.value}'),trailing:FilledButton(onPressed:()=>book(s.key,s.value),child:const Text('Book'))))),
 if(owner) FilledButton(onPressed:()=>setState(()=>tab=1),child:const Text('Manage appointments'))
 ] else if(tab==1)...[
 Text('Appointments',style:Theme.of(context).textTheme.headlineSmall),
 if(bookings.isEmpty)const Padding(padding:EdgeInsets.all(24),child:Text('No appointments yet. Book a service to get started.')),
 ...bookings.map((b)=>Card(child:Padding(padding:const EdgeInsets.all(12),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text('${b['service']} • ₹${b['price']}',style:Theme.of(context).textTheme.titleMedium),Text('${b['customer']} · ${b['stylist']}'),Text('${b['slot']}'.replaceFirst('T',' ').substring(0,16)),Chip(label:Text('${b['status']}')),Wrap(spacing:8,children:[
 if(b['status']=='Confirmed') TextButton(onPressed:()=>status(b['id'] as int,'Cancelled'),child:const Text('Cancel')),
 if(owner&&b['status']=='Confirmed') FilledButton(onPressed:()=>status(b['id'] as int,'In progress'),child:const Text('Check in')),
 if(owner&&b['status']=='In progress') FilledButton(onPressed:()=>status(b['id'] as int,'Completed'),child:const Text('Complete')),
 if(owner&&b['status']=='Completed') FilledButton(onPressed:()=>status(b['id'] as int,'Paid'),child:const Text('Record payment'))
 ])]))))
 ] else ...[
 Text(owner?'Customer records':'Profile',style:Theme.of(context).textTheme.headlineSmall),
 if(owner)...bookings.map((b)=>b['customer'].toString()).toSet().map((n)=>ListTile(leading:const Icon(Icons.person),title:Text(n),subtitle:Text('${bookings.where((b)=>b['customer']==n).length} appointments'))) else const ListTile(leading:Icon(Icons.person),title:Text('Demo customer'),subtitle:Text('Local offline prototype'))
 ]
 ]),bottomNavigationBar:NavigationBar(selectedIndex:tab,onDestinationSelected:(i)=>setState(()=>tab=i),destinations:[NavigationDestination(icon:Icon(owner?Icons.dashboard:Icons.home),label:owner?'Dashboard':'Home'),const NavigationDestination(icon:Icon(Icons.calendar_month),label:'Bookings'),NavigationDestination(icon:const Icon(Icons.person),label:owner?'Customers':'Profile')]));
 }
}
