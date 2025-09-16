class Animal{
  //special function that takes incoming parameters
  constructor(br="human", name="Nobody",lang="silence"){
    //personal properties
    this.bread = br;
    this.name = name;
    this.language = lang;
  }
  //personal function
  talk(){
    print(this.language)
  }
  
  expressYourself(){
    print("Hello, I'm"+this.bread+ ", I say"+this.language)
    }
    
}