var Car = /** @class */ (function () {
    function Car(model) {
        this.model = model;
    }
    Car.prototype.displayModel = function () {
        console.log('Car Model Name: ${this.model}');
    };
    return Car;
}());
var obj1 = new model('Mustang');
obj1.displaymodel();
// multilevel inheritance
// var Model = function() { 
//     this.names = ["name1", "name2"]; 
//  } 
//  Model.prototype.Item = function(args) { 
//     this.init = function(item_name) { 
//        this.names[0] = item_name; 
//     } 
//  }
//  var m = new Model();
//  var i = new m.Item();
//  i.init("New Name"); 
