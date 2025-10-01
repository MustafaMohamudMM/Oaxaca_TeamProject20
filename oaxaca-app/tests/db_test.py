import unittest
import sys
import os
from flask import current_app, g
import sqlite3
import time

#As the testing is in a sub folder to the db and flask_test files. 
#You have to change the directory path to the parent. 
current = os.path.dirname(os.path.realpath(__file__))
parent = os.path.dirname(current)
sys.path.append(parent)

import mainCode.backend_main as backend_main
from db import get_db


class database_testing(unittest.TestCase):

    #Test for the appertizers table.
    def test_appertizers(self):
        #Have to use app_context() as the database in run within the app.
        with backend_main.create_app().app_context():
            db = get_db()
            result = db.execute('Select * FROM appertizers').fetchone()
            db.commit()
            #Have to use multiple assert equals as row_factory = sqlite3.Row is active.
            #This means without the specific index all that result returns is the object.
            self.assertEqual(result[0], 'Prawns')
            self.assertEqual(result[1], "Yes")
            self.assertEqual(result[2], "Yes")
            self.assertEqual(result[3], "Yes")
            self.assertEqual(result[4], "Yes")
            self.assertEqual(result[5], 4)
            db.close()

    #Test for the mains table.
    def test_mains(self):
        with backend_main.create_app().app_context():
            db = get_db()
            mains = db.execute('Select * FROM mains').fetchone()
            db.commit()
            
            self.assertEqual(mains[0], "Hot dog")
            self.assertEqual(mains[1], "Yes")
            self.assertEqual(mains[2], "Yes")
            self.assertEqual(mains[3], "Yes")
            self.assertEqual(mains[4], "Yes")
            self.assertEqual(mains[5], 6)
            db.close()

    def test_sides(self):
        with backend_main.create_app().app_context():
            db = get_db()
            mains = db.execute('Select * FROM sides').fetchone()
            db.commit()

            self.assertEqual(mains[0], "Fries")
            self.assertEqual(mains[1], "Yes")
            self.assertEqual(mains[2], "Yes")
            self.assertEqual(mains[3], "Yes")
            self.assertEqual(mains[4], "Yes")
            self.assertEqual(mains[5], 2)
            db.close()

    def test_dessets(self):
        with backend_main.create_app().app_context():
            db = get_db()
            mains = db.execute('Select * FROM desserts').fetchone()
            db.commit()
            
            self.assertEqual(mains[0], "Ice Cream")
            self.assertEqual(mains[1], "Yes")
            self.assertEqual(mains[2], "Yes")
            self.assertEqual(mains[3], "Yes")
            self.assertEqual(mains[4], "Yes")
            self.assertEqual(mains[5], 5)
            db.close()

    def test_drinks(self):
        with backend_main.create_app().app_context():
            db = get_db()
            mains = db.execute('Select * FROM drinks').fetchone()
            db.commit()
            
            self.assertEqual(mains[0], "Coke")
            self.assertEqual(mains[1], 2)
            db.close()

    def test_update_order_contents(self):
        with backend_main.create_app().app_context():
            db = get_db()

            # Insert a new order into the database
            db.execute("INSERT INTO orders (table_num, waiter_id, appertizers, mains, desserts, sides, drinks, notes) "
                       "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                       (1, 1, 'Prawns', 'Hot dog', 'Ice Cream', 'Fries', 'Coke', 'No special notes'))
            db.commit()

            # Retrieve the order id of the inserted order and update it
            order_id = db.execute("SELECT rowid FROM orders WHERE table_num = ?", (1,)).fetchone()[0]
            db.execute("UPDATE orders SET appertizers = ?, mains = ?, desserts = ?, sides = ?, drinks = ? "
                       "WHERE rowid = ?",
                       ('Calamari', 'Burger', 'Chocolate Cake', 'Salad', 'Lemonade', order_id))
            db.commit()

            # Retrieve the updated order from the database and test
            updated_order = db.execute("SELECT * FROM orders WHERE rowid = ?", (order_id,)).fetchone()
            self.assertEqual(updated_order['appertizers'], 'Calamari')
            self.assertEqual(updated_order['mains'], 'Burger')
            self.assertEqual(updated_order['desserts'], 'Chocolate Cake')
            self.assertEqual(updated_order['sides'], 'Salad')
            self.assertEqual(updated_order['drinks'], 'Lemonade')

            db.close()

    def test_query_performance(self):
        with backend_main.create_app().app_context():
            db = get_db()

            # Record the initial number of rows in the orders table
            initial_row_count = db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
            db.execute("INSERT INTO orders (table_num, waiter_id, appertizers, mains, desserts, sides, drinks, notes) "
                    "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                    (1, 1, 'Prawns', 'Hot dog', 'Ice Cream', 'Fries', 'Coke', 'No special notes'))
            db.commit()

            start_time = time.time()
            db.execute("SELECT * FROM orders").fetchall()
            end_time = time.time()
            execution_time = end_time - start_time

            print("Query execution time:", execution_time)
            self.assertLess(execution_time, 0.1) 

            # Delete the inserted order to leave the database clean
            db.execute("DELETE FROM orders WHERE table_num = ?", (1,))
            db.commit()
            final_row_count = db.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
            self.assertEqual(final_row_count, initial_row_count)

        db.close()


if __name__ == '__main__':
    unittest.main()