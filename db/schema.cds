namespace db;

entity Feedback {
        key ID        : UUID;
            Name      : String;
            Subject   : String;
            Message   : String;
            Hidden    : Boolean @default : false;
            CreatedAt : Timestamp;
    };
