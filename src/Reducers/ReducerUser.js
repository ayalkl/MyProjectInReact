const GlobalVar = {
  savedUser: {
    userName: "asd",
    phone: "123"
  },
  isLogin: false
}
const initialState = {
  userName: "",
  phone: "",
  isLogin: false
};

const userReducer = (state = GlobalVar, action) => {
  switch (action.type) {
    case "Login": 
      // אם הנתונים מהטופס תואמים למשתמש השמור
      if (
        action.payload.userName === state.savedUser.userName &&
        action.payload.Phone === state.savedUser.phone
      ) {
        return {
          userName: action.payload?.userName, 
          phone: action.payload?.Phone,
          isLogin: true
        };
      }
      else {
        //  מה קורה כשזה לא טוב
        alert("השם או הטלפון לא נכונים");
        return state;
      }
    // אם התנאי לא מתקיים, הוא פשוט יגיע ל-סטייט
    default:
      return state;
  }
}
export default userReducer;


