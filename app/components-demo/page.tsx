'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';

export default function ComponentsDemoPage() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const { addToast } = useToast();

  const handleTestToast = (type: 'success' | 'error' | 'warning' | 'info') => {
    addToast({
      type,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Toast`,
      message: `This is a ${type} notification message!`,
      duration: 5000,
    });
  };

  const handleLoadingTest = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  const handleInputValidation = () => {
    if (inputValue.length < 3) {
      setInputError('Must be at least 3 characters');
    } else {
      setInputError('');
      addToast({
        type: 'success',
        title: 'Valid input!',
        message: `You entered: ${inputValue}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            UI Components Demo
          </h1>
          <p className="text-gray-600">
            Test all the components built for Cox House Cup
          </p>
        </div>

        {/* Buttons */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Different button variants and sizes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Variants */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Variants</h3>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="outline">Outline</Button>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Sizes</h3>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            {/* States */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">States</h3>
              <div className="flex flex-wrap gap-2">
                <Button loading={loading} onClick={handleLoadingTest}>
                  {loading ? 'Loading...' : 'Test Loading'}
                </Button>
                <Button disabled>Disabled</Button>
                <Button fullWidth>Full Width</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card variant="default">
            <CardHeader>
              <CardTitle>Default Card</CardTitle>
              <CardDescription>Basic card variant</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">This is a default card with no border or shadow.</p>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardHeader>
              <CardTitle>Bordered Card</CardTitle>
              <CardDescription>Card with border</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">This card has a subtle border.</p>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Elevated Card</CardTitle>
              <CardDescription>Card with shadow</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">This card has a shadow for elevation.</p>
            </CardContent>
          </Card>
        </div>

        {/* Inputs */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Input Fields</CardTitle>
            <CardDescription>Form inputs with validation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Username"
              placeholder="Enter username"
              helperText="At least 3 characters"
              fullWidth
            />

            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              fullWidth
            />

            <Input
              label="Test Validation"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              error={inputError}
              helperText="Type at least 3 characters"
              fullWidth
            />

            <Button onClick={handleInputValidation}>Validate Input</Button>
          </CardContent>
        </Card>

        {/* Modal */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Modal</CardTitle>
            <CardDescription>Dialog with backdrop and actions</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setShowModal(true)}>Open Modal</Button>
          </CardContent>
        </Card>

        {/* Spinners */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Spinners</CardTitle>
            <CardDescription>Loading indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Sizes</h3>
              <div className="flex items-center gap-4">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" />
                <Spinner size="xl" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Variants</h3>
              <div className="flex items-center gap-4">
                <Spinner variant="primary" />
                <Spinner variant="secondary" />
                <div className="bg-gray-800 p-4 rounded">
                  <Spinner variant="white" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Toast Notifications */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Toast Notifications</CardTitle>
            <CardDescription>Auto-dismissing notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => handleTestToast('success')}>
                Success Toast
              </Button>
              <Button variant="danger" onClick={() => handleTestToast('error')}>
                Error Toast
              </Button>
              <Button variant="secondary" onClick={() => handleTestToast('warning')}>
                Warning Toast
              </Button>
              <Button variant="outline" onClick={() => handleTestToast('info')}>
                Info Toast
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Task Card Example */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Example: Task Card</CardTitle>
            <CardDescription>How components work together</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Clean the garage</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Sweep floor, organize tools, take out trash
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      ⭐ 50 points
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      ✓ Completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="primary" size="sm">View Details</Button>
            <Button variant="ghost" size="sm">Mark Complete</Button>
          </CardFooter>
        </Card>
      </div>

      {/* Modal Component */}
      <Modal open={showModal} onClose={() => setShowModal(false)} size="md">
        <ModalHeader>
          <ModalTitle>Example Modal</ModalTitle>
        </ModalHeader>
        <ModalContent>
          <p className="text-gray-600">
            This is a modal dialog. You can click outside, press ESC, or use the buttons below to close it.
          </p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-900">
              💡 Modals are great for confirmations, forms, and focused actions.
            </p>
          </div>
        </ModalContent>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            setShowModal(false);
            addToast({
              type: 'success',
              title: 'Action confirmed!',
              message: 'You clicked the confirm button',
            });
          }}>
            Confirm
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
