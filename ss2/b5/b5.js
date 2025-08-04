const phoneBooks = [];
const addContact = (name,phone,email) =>{
    const infor = [name,phone,email];
    phoneBooks.push(infor);
}
const displayContact = (phoneBooks) =>{
    console.log(phoneBooks);
}
addContact("HaiDung","0987654321","haidung@2006");
addContact("Dung","0987654322","haidung@2007");
displayContact(phoneBooks);
