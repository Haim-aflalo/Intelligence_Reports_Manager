import { db } from './data.js';
import { nanoid } from 'nanoid';

function generateReport(id = null, weapons, text, terroristName = null) {
  if (!id || id.trim().length === 0) {
    id = nanoid();
  }
  if (!terroristName || terroristName.trim().length === 0) {
    return {
      id: id,
      weapons: [weapons],
      text: text,
      terroristName: 'Muhammad — unknown last name',
    };
  } else {
    return {
      id: id,
      weapons: [weapons],
      text: text,
      terroristName: terroristName,
    };
  }
}

function addIntoDb(report) {
  const requiredKeys = ['id', 'weapons', 'text', 'terroristName'];

  for (let key of requiredKeys) {
    if (!report.hasOwnProperty(key)) {
      throw new Error('invalid report');
    }
  }

  for (let obj of db) {
    if (obj.id == report.id) {
      throw new Error('you already had a report with this id');
    }
  }
  db.push(report);
  return db;
}

function searchbyId(id) {
  for (let i in db) {
    if (db[i].id == id) {
      return db[i];
    }
  }
  throw new Error('report not found');
}

function getAllReports() {
  return db.sort((a, b) => (a.id > b.id ? 1 : b.id > a.id ? -1 : 0));
}

function getAllReportsByField(field) {
  return db.sort((a, b) =>
    a[field] > b[field] ? 1 : b[field] > a[field] ? -1 : 0
  );
}

function deleteById(id) {
  for (let i in db) {
    if (db[i].id == id) {
      return db.splice(i, 1);
    }
  }
  throw new Error('report not found');
}

function editData(id, updates) {
  for (let obj of db) {
    if (obj.id == id) {
      for (let key in updates) {
        if (!key in obj) {
          throw new Error('invalid updates');
        }
        if (key == 'weapons') {
          obj[key] = [updates[key]];
        } else {
          obj[key] = updates[key];
        }
      }
      return db;
    }
  }
  throw new Error('Report with the given ID not found');
}

export {
  addIntoDb,
  generateReport,
  getAllReports,
  getAllReportsByField,
  deleteById,
  editData,
  searchbyId,
};
