import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Float "mo:base/Float";

persistent actor {
  var currentValue : Float = 300;

  public query func greet(name : Text) : async Text {
    "Hello, " # name # "!"
  };

  public query func checkBalance() : async Float {
    return currentValue
  };

  public func topUP( deposit : Float): async Float{
    currentValue+=deposit;
    Debug.print(Float.toText(currentValue));
    currentValue;
  };


  public func withdraw( amount :Float): async Float{
    let tempV : Float = currentValue-amount;
    if (tempV >= 0){
      currentValue-=amount;
    Debug.print(Float.toText(currentValue));
    };
    currentValue;
  };

  var startTime = Time.now();

 public func compoundInterest(){
  let currentTime = Time.now();
  let timeElapsed= (currentTime-startTime)/1000000000;
  currentValue := currentValue * (1.01 ** Float.fromInt(timeElapsed));
  startTime := currentTime;
 }

}
