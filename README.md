# Email Duplicate Remover

A simple Node.js script to remove duplicate email addresses from text files. Each line is identified as unique based on its email address - if the same email exists multiple times, only the first occurrence is kept.

## Features

- ✅ Removes duplicate entries based on email addresses
- ✅ Case-insensitive email matching
- ✅ Preserves the first occurrence of each unique email
- ✅ Can overwrite the original file or create a new output file
- ✅ Provides detailed summary of removed duplicates
- ✅ Handles various text formats

## Requirements

- Node.js (version 14 or higher)

## Installation

No additional dependencies are required! Just clone or download this project.

```bash
# Clone the repository
git clone <repository-url>
cd ps-duplicate-remover

# Or if you already have the files, just navigate to the directory
cd ps-duplicate-remover
```

## Usage

### Basic Usage (Overwrite Original File)

```bash
node removeDuplicates.js input.txt
```

This will remove duplicates from `input.txt` and overwrite the original file.

### Save to a Different File

```bash
node removeDuplicates.js input.txt output.txt
```

This will read from `input.txt` and save the deduplicated content to `output.txt`.

### Using NPM Scripts

```bash
npm start input.txt
```

Or:

```bash
npm run remove-duplicates input.txt output.txt
```

## Input File Format

The script expects a text file with lines in the format:

```
FirstName email@address.com
AnotherName another@email.com
```

Each line should contain a name followed by an email address. The script will:
1. Extract the email address from each line
2. Keep only the first occurrence of each unique email
3. Remove all subsequent lines with the same email address

### Example Input

```
Adrian adrian.san.pedro@outlook.com
Codie codie@asteres-technologies.com
Daniel imdanielpark@icloud.com
Jack jackrwoods@gmail.com
Jack j@ckgisel.com
Daniel imdanielpark@icloud.com
```

### Example Output

```
Adrian adrian.san.pedro@outlook.com
Codie codie@asteres-technologies.com
Daniel imdanielpark@icloud.com
Jack jackrwoods@gmail.com
Jack j@ckgisel.com
```

Note: The second occurrence of `imdanielpark@icloud.com` is removed. Even though "Jack" appears twice, they have different email addresses, so both are kept.

## Output

The script provides a detailed summary:

```
==================================================
Email Duplicate Remover
==================================================

Processing duplicates...

  ✗ Removed duplicate: Daniel imdanielpark@icloud.com (imdanielpark@icloud.com)

==================================================
✓ Duplicate Removal Complete!
==================================================
Input file: input.txt
Output file: input.txt
Total lines processed: 30
Unique entries kept: 27
Duplicates removed: 1
==================================================
```

## How It Works

1. **Read**: The script reads the entire input file
2. **Parse**: Each line is parsed to extract the email address using regex
3. **Deduplicate**: Emails are stored in a Set (case-insensitive) to track uniqueness
4. **Filter**: Only lines with unique emails are kept
5. **Write**: The deduplicated content is written to the output file

## Notes

- Email matching is **case-insensitive** (e.g., `test@email.com` and `Test@Email.com` are considered the same)
- Empty lines are preserved
- Lines without valid email addresses are kept as-is
- The script uses the standard email regex pattern: `[\w.-]+@[\w.-]+\.\w+`

## Testing

A sample `input.txt` file is included with test data. Run:

```bash
node removeDuplicates.js input.txt
```

To see the script in action!

## License

MIT

## Author

Created for email list deduplication tasks.

