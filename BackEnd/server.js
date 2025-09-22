const express = require('express')
const oracledb = require('oracledb')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

const clientLibDir = "C:\\oracle\\instantclient_23_9"

oracledb.initOracleClient({ libDir: clientLibDir })

const dbConfig = {
  user: "DBT68027",
  password: "64543",
  connectString: `(DESCRIPTION=
    (ADDRESS=(PROTOCOL=TCP)(HOST=203.188.54.7)(PORT=1521))
    (CONNECT_DATA=(SID=Database))
  )`,
}

async function initOracle() {
  try {
    await oracledb.createPool(dbConfig);
    console.log("✅ Oracle DB connected");
  } catch (err) {
    console.error("❌ Oracle DB connection error:", err);
    process.exit(1);
  }
}


// app.get("/empbus", async (req, res) => {
//   let connection;
//   try {
//     connection = await oracledb.getConnection();
//     const result = await connection.execute(`SELECT * FROM empbus`);
//     res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("DB Error");
//   } finally {
//     if (connection) {
//       await connection.close();
//     }
//   }
// });

// app.get("/login", async (req, res) => {
//   let connection;
//   try {
//     connection = await oracledb.getConnection();
//     const result = await connection.execute(`SELECT * FROM empbus`);
//     res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("DB Error");
//   } finally {
//     if (connection) {
//       await connection.close();
//     }
//   }
// });

app.get('/', async (req,res)=>{
    try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(`SELECT * FROM empbus`);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).send("DB Error");
  }

})

app.post("/login", async (req, res) => {
    const { ID, Passwd } = req.body;

    let connection;
    try {
        connection = await oracledb.getConnection();

        const result = await connection.execute(
        `SELECT * FROM empbus
            WHERE ID = :ID and PASSWD = :Passwd`,
        { ID , Passwd }
        )

        if (result.rows.length > 0) {
            const userInfo = result.rows.map((row) => ({
                id: row[0],
                fname: row[1],
                lname: row[2],
                passwd: row[3],
                deptid: row[4],
                posid: row[5],
                perid: row[6],
            }));

            res.json({ message: "Sign In Success, Welcome" , userInfo});

        } else {
            res.status(401).json({ message: "Invalid ID or Password"});
        }

    } catch (err) {
        console.error(err);
        res.status(500).send("DB Match Error");
    } finally {
        if (connection) await connection.close();
    }
});

app.post('/navbar', async(req,res)=>{
  const { perid } = req.body;
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(`select listper.id , listper.NAME from listper
          join per_detail_bus on listper.id = per_detail_bus.LISTPERID
          join perbus on perbus.id = per_detail_bus.PERID
          where perbus.id = :perid`,{perid},{ outFormat: oracledb.OUT_FORMAT_OBJECT });
    res.json({
      status: "success",
      data:result.rows,
    })
  } catch (err) {
      console.error(err);
      res.status(500).json({
        status: "Error",
        data:"Database query error"
      });
  } finally {
    if (connection) {
      await connection.close();
    }
  }
})



// 🔹 Update employee
// app.put("/employees/:id", async (req, res) => {
//   const { id } = req.params;
//   const { EmpName, EmpAddress, Salary } = req.body;


//   let connection;
//   try {
//     connection = await oracledb.getConnection();
//     await connection.execute(
//       `UPDATE Employee
//        SET EmpName = :EmpName, EmpAddress = :EmpAddress, Salary = :Salary
//        WHERE EmpId = :id`,
//       { EmpName, EmpAddress, Salary, id },
//       { autoCommit: true }
//     );
//     res.json({ message: "Employee updated successfully!" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("DB Update Error");
//   } finally {
//     if (connection) await connection.close();
//   }
// });


// 🔹 Delete employee
// app.delete("/employees/:id", async (req, res) => {
//   const { id } = req.params;


//   let connection;
//   try {
//     connection = await oracledb.getConnection();
//     await connection.execute(
//       `DELETE FROM Employee WHERE EmpId = :id`,
//       { id },
//       { autoCommit: true }
//     );
//     res.json({ message: "Employee deleted successfully!" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("DB Delete Error");
//   } finally {
//     if (connection) await connection.close();
//   }
// });

 
initOracle().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});
