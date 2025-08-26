import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LanguageThemeToggle } from './LanguageThemeToggle';
import { ArrowLeft, CheckCircle, XCircle, Loader2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { projectId } from '../utils/supabase/info';
import { 
  TestResult, 
  initialTests, 
  testSupabaseConnection,
  testBackendHealth,
  testTutorsEndpoint,
  testAuthEndpoint,
  testAIChatEndpoint
} from '../utils/debugTests';

interface DebugScreenProps {
  onNavigate: (screen: string) => void;
}

const testFunctions = [
  testSupabaseConnection,
  testBackendHealth,
  testTutorsEndpoint,
  testAuthEndpoint,
  testAIChatEndpoint
];

export function DebugScreen({ onNavigate }: DebugScreenProps) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);

  const runTests = async () => {
    setLoading(true);
    const testResults = [...initialTests];
    setResults([...testResults]);

    // Run all tests
    for (let i = 0; i < testFunctions.length; i++) {
      const testResult = await testFunctions[i]();
      testResults[i] = { ...testResults[i], ...testResult };
      setResults([...testResults]);
    }

    setLoading(false);

    // Show summary toast
    const successCount = testResults.filter(r => r.status === 'success').length;
    const totalCount = testResults.length;
    
    if (successCount === totalCount) {
      toast.success('All tests passed!');
    } else if (successCount > 0) {
      toast.info(`${successCount}/${totalCount} tests passed`);
    } else {
      toast.error('All tests failed - server may be down');
    }
  };

  const StatusIcon = ({ status }: { status: 'pending' | 'success' | 'error' }) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <div className="w-5 h-5 bg-gray-300 rounded-full" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className="text-lg font-semibold">System Debug</h1>
            </div>
            <LanguageThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* System Info */}
          <Card>
            <CardHeader>
              <CardTitle>System Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm">
                <p><strong>Project ID:</strong> {projectId}</p>
                <p><strong>Supabase URL:</strong> https://{projectId}.supabase.co</p>
                <p><strong>Backend URL:</strong> https://{projectId}.supabase.co/functions/v1/make-server-3d834758</p>
                <p><strong>Browser:</strong> {navigator.userAgent.split(' ').pop()}</p>
                <p><strong>Timestamp:</strong> {new Date().toISOString()}</p>
              </div>
            </CardContent>
          </Card>

          {/* Test Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                System Connectivity Tests
                <Button 
                  onClick={runTests} 
                  disabled={loading}
                  size="sm"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Testing...
                    </>
                  ) : (
                    'Run Tests'
                  )}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {results.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  Click "Run Tests" to check system connectivity
                </p>
              ) : (
                <div className="space-y-4">
                  {results.map((result) => (
                    <div key={result.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{result.name}</span>
                        <StatusIcon status={result.status} />
                      </div>
                      {result.message && (
                        <p className={`text-sm mb-1 ${
                          result.status === 'error' ? 'text-red-600 dark:text-red-400' : 
                          result.status === 'success' ? 'text-green-600 dark:text-green-400' : 
                          'text-muted-foreground'
                        }`}>
                          {result.message}
                        </p>
                      )}
                      {result.details && (
                        <details className="text-xs text-muted-foreground">
                          <summary className="cursor-pointer hover:text-foreground">
                            Show details
                          </summary>
                          <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-x-auto">
                            {result.details}
                          </pre>
                        </details>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Troubleshooting */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                Troubleshooting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm space-y-2">
                <p><strong>If backend tests fail:</strong></p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>The Supabase Edge Function may not be deployed</li>
                  <li>Check your internet connection</li>
                  <li>The app will use demo data when the backend is unavailable</li>
                </ul>
                <p className="mt-4"><strong>If Supabase client fails:</strong></p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Check if the project ID and API key are correct</li>
                  <li>Verify the Supabase project is active</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}