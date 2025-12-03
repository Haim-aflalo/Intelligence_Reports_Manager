import input from 'analiza-sync';
import { db } from './data.js';
import {
  addIntoDb,
  generateReport,
  getAllReports,
  deleteById,
  editData,
  searchbyId,
} from './functions.js';

while (true) {
  const menu =
    '-----Menu-------\n1. Add a new intelligence report\n2. Show all reports\n3. Search report by ID\n4. Delete report by ID\n5. Edit report by ID\n0. Exit\n';
  const choice = input(menu);
  // console.log(choice);

  switch (choice) {
    case '1':
      const id = input('enter an id or press enter to gererate randomly ');
      const weapons = input('enter a weapon ');
      const text = input('enter a text to your repport ');
      const name = input("enter the terrorist name's or press enter ");
      let report = generateReport(id, weapons, text, name);
      console.log(addIntoDb(report));

      continue;

    case '2':
      const reports = getAllReports();
      console.log(reports);
      continue;

    case '3':
      const theId = input('enter an id to search a report ');
      let result = searchbyId(theId);
      console.log(result);
      continue;

    case '4':
      const DelId = input('enter an id to delete a report ');
      deleteById(DelId);
      console.log(db);
      continue;

    case '5':
      const EdId = input('enter an id to edit a report ');
      let obj = {};
      let flag = true;
      while (flag) {
        let key = input('enter the key model to update ');
        let value = input('enter the value model to update ');
        obj[key] = value;
        let choice = input('another thing ? (y/n) ');
        if (choice == 'n') {
          flag = false;
        }
      }
      editData(EdId, obj);
      console.log(db);
      continue;

    case '0':
      break;
  }
  break;
}
