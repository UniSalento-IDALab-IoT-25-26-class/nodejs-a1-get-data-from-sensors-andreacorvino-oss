const sensorLib = require('node-sht-sensor'); //include existing module called 'node-dht-sensor'

//Setup sensor, exit failed
var sensorType = 11; //11 for DHT11, 22 for DHT22 and AM2303
var sensorPin = 4; //The GPIO pin number for sensor signal

if(!sensorLib.initialize(sensorType, sensorPin))
{
 //print a warning message in the console
 console.warn('Failed to initilize sensor');
 process.exit(1);
}

//Automatically update sensor value every 2 seconds
//we use a nested function (function inside another function)
setIntervall(function){
 var readout = sensorLib.read();

 console.log('Temperature:', readout.temperature.toFixed(1) + 'C');
 console.log('Humidity:', readout.humidity.toFixed(1) + '%');
}, 2000);
