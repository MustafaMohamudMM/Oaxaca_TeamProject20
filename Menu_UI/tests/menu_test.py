import os
import tempfile
import unittest
from appIvan import create_app
from db import get_db, init_db

# Adjust the import path for the Flask application
from ..appIvan import create_app
# Adjust the import path for the db module
from ..db import get_db, init_db

class TestMenuRoutes(unittest.TestCase):
    def setUp(self):
        self.app = create_app({
            'TESTING': True,
        })
        self.client = self.app.test_client()
        self.db_fd, self.db_path = tempfile.mkstemp()
        self.app.config['DATABASE'] = self.db_path

        with self.app.app_context():
            init_db()

    def tearDown(self):
        os.close(self.db_fd)
        os.unlink(self.db_path)

    def test_add_appetizer(self):
        response = self.client.post('/menu/add-specific-item/appetizer', data={
            'title': 'Test Appetizer',
            'vegan': '1',
            'gluten_free': '0',
            'vegetarian': '1',
            'nuts_free': '1',
            'cost': '10.99'
        })
        self.assertIn(b'New appetizer added successfully!', response.data)

    def test_add_drink(self):
        response = self.client.post('/menu/add-specific-item/drink', data={
            'title': 'Test Drink',
            'cost': '5.99'
        })
        self.assertIn(b'New drink added successfully!', response.data)

    def test_add_to_order(self):
        response = self.client.post('/menu/add_to_order/mains', data={
            'table_number': '1',
            'selected_main[]': ['Main 1', 'Main 2']
        })
        self.assertIn(b'Main added to order successfully!', response.data)

    def test_view_basket(self):
        response = self.client.get('/menu/basket')
        self.assertIn(b'No Orders submitted yet.', response.data)

        # Assuming there's already an order with table number 1
        response = self.client.post('/menu/add_to_order/mains', data={
            'table_number': '1',
            'selected_main[]': ['Main 1', 'Main 2']
        })
        self.assertIn(b'Main added to order successfully!', response.data)

        response = self.client.get('/menu/basket')
        self.assertIn(b'Total Cost:', response.data)

if __name__ == '__main__':
    unittest.main()
